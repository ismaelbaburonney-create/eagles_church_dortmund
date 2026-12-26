import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  Firestore,
  collection,
  collectionData,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
} from '@angular/fire/firestore';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../services/auth.service';
import {
  SERVICE_IMAGE_CATEGORIES,
  ServiceImage,
  ServiceImageCategory,
  getCategoryTranslationKey,
  getCreatedAtDate,
  readAndOptimizeImageAsBase64,
  sortServiceImages,
} from '../../../models/service-image.model';

type StatusFilter = 'ALL' | 'PUBLISHED' | 'DRAFT';
type SortOrder = 'newest' | 'oldest';

interface PhotoFormModel {
  id?: string;
  title: string;
  description: string;
  category: ServiceImageCategory;
  imageBase64: string;
  isPublished: boolean;
  createdAt?: any;
}

@Component({
  selector: 'app-service-image-management',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, RouterLink],
  templateUrl: './service-image-management.component.html',
  styleUrls: ['./service-image-management.component.scss'],
})
export class ServiceImageManagementComponent implements OnInit, OnDestroy {
  readonly categories = SERVICE_IMAGE_CATEGORIES;

  images: ServiceImage[] = [];

  // Search, Filter & Sort state
  searchQuery = '';
  selectedFilterCategory: 'ALL' | ServiceImageCategory = 'ALL';
  selectedStatusFilter: StatusFilter = 'ALL';
  sortOrder: SortOrder = 'newest';

  // Auth & loading state
  isAdmin = false;
  isCheckingAuth = true;
  currentUserInfo: { uid: string; email: string | null } | null = null;
  uidCopied = false;
  isLoading = true;
  isSaving = false;
  isDeleting = false;
  busyImageId: string | null = null;

  statusMessage: { type: 'success' | 'error'; text: string } | null = null;
  loadError: string | null = null;

  // Unified Add/Edit Photo Modal state
  isFormModalOpen = false;
  isEditMode = false;
  isDragging = false;
  formModel: PhotoFormModel = this.createEmptyForm();
  formPreview: string | null = null;
  formError: string | null = null;

  // Delete Confirmation Modal state
  imagePendingDelete: ServiceImage | null = null;

  // Optional Quick Lightbox Preview
  previewModalImage: ServiceImage | null = null;

  @ViewChild('modalFileInput') modalFileInput?: ElementRef<HTMLInputElement>;

  private subscriptions = new Subscription();

  constructor(
    private firestore: Firestore,
    private cdr: ChangeDetectorRef,
    private translate: TranslateService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const adminSub = this.authService.isAdmin().subscribe(admin => {
      this.isAdmin = admin;
      this.isCheckingAuth = false;
      this.cdr.detectChanges();
    });
    this.subscriptions.add(adminSub);

    void this.authService.isCurrentUserAdmin().then(admin => {
      this.isAdmin = admin;
      this.isCheckingAuth = false;
      this.currentUserInfo = this.authService.getCurrentUserInfo();
      if (admin) {
        this.subscribeToServiceImages();
      } else {
        this.isLoading = false;
      }
      this.cdr.detectChanges();
    });
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private subscribeToServiceImages(): void {
    this.isLoading = true;
    this.loadError = null;

    const imagesCollection = collection(this.firestore, 'serviceImages');
    const imagesSub = collectionData(imagesCollection, { idField: 'id' }).subscribe({
      next: docs => {
        this.images = docs as ServiceImage[];
        this.isLoading = false;
        this.loadError = null;
        this.cdr.detectChanges();
      },
      error: error => {
        console.error('Error loading service images:', error);
        this.isLoading = false;
        this.loadError = this.translate.instant('SERVICE_GALLERY_ADMIN.LOAD_ERROR');
        this.cdr.detectChanges();
      },
    });

    this.subscriptions.add(imagesSub);
  }

  get filteredImages(): ServiceImage[] {
    const queryText = this.searchQuery.trim().toLowerCase();

    const filtered = this.images.filter(img => {
      const matchesTitle =
        !queryText ||
        (img.title ?? '').toLowerCase().includes(queryText) ||
        (img.description ?? '').toLowerCase().includes(queryText);

      const matchesCategory =
        this.selectedFilterCategory === 'ALL' || img.category === this.selectedFilterCategory;

      const matchesStatus =
        this.selectedStatusFilter === 'ALL' ||
        (this.selectedStatusFilter === 'PUBLISHED' && img.isPublished) ||
        (this.selectedStatusFilter === 'DRAFT' && !img.isPublished);

      return matchesTitle && matchesCategory && matchesStatus;
    });

    return sortServiceImages(filtered, this.sortOrder);
  }

  get hasActiveFilters(): boolean {
    return (
      this.searchQuery.trim().length > 0 ||
      this.selectedFilterCategory !== 'ALL' ||
      this.selectedStatusFilter !== 'ALL'
    );
  }

  get publishedCount(): number {
    return this.images.filter(img => img.isPublished).length;
  }

  get unpublishedCount(): number {
    return this.images.filter(img => !img.isPublished).length;
  }

  getCategoryKey(category: string): string {
    return getCategoryTranslationKey(category);
  }

  getUploadDate(image: ServiceImage): Date | null {
    return getCreatedAtDate(image.createdAt) ?? getCreatedAtDate(image.updatedAt);
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedFilterCategory = 'ALL';
    this.selectedStatusFilter = 'ALL';
    this.sortOrder = 'newest';
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.formModel = this.createEmptyForm();
    this.formPreview = null;
    this.formError = null;
    this.isDragging = false;
    this.isFormModalOpen = true;
    this.cdr.detectChanges();
  }

  openEditModal(image: ServiceImage): void {
    this.isEditMode = true;
    this.formModel = {
      id: image.id,
      title: image.title ?? '',
      description: image.description ?? '',
      category: image.category,
      imageBase64: image.imageBase64 ?? '',
      isPublished: !!image.isPublished,
      createdAt: image.createdAt,
    };
    this.formPreview = image.imageBase64 || null;
    this.formError = null;
    this.isDragging = false;
    this.isFormModalOpen = true;
    this.cdr.detectChanges();
  }

  closeFormModal(form?: NgForm): void {
    this.isFormModalOpen = false;
    this.isEditMode = false;
    this.isDragging = false;
    this.formModel = this.createEmptyForm();
    this.formPreview = null;
    this.formError = null;
    if (this.modalFileInput?.nativeElement) {
      this.modalFileInput.nativeElement.value = '';
    }
    form?.resetForm(this.createEmptyForm());
    this.cdr.detectChanges();
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  async onDrop(event: DragEvent): Promise<void> {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const files = event.dataTransfer?.files;
    if (!files || files.length === 0) return;

    await this.processSelectedFile(files[0]);
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    await this.processSelectedFile(input.files[0]);
    input.value = '';
  }

  private async processSelectedFile(file: File): Promise<void> {
    this.formError = null;
    try {
      const base64 = await readAndOptimizeImageAsBase64(file);
      this.formPreview = base64;
      this.formModel.imageBase64 = base64;
    } catch (error: any) {
      this.formError = this.resolveImageError(error?.message);
    }
    this.cdr.detectChanges();
  }

  removeSelectedImage(): void {
    this.formPreview = null;
    this.formModel.imageBase64 = '';
    this.formError = null;
    if (this.modalFileInput?.nativeElement) {
      this.modalFileInput.nativeElement.value = '';
    }
    this.cdr.detectChanges();
  }

  async submitPhotoForm(form: NgForm): Promise<void> {
    if (!this.isAdmin) {
      this.formError = this.translate.instant('SERVICE_GALLERY_ADMIN.UNAUTHORIZED');
      return;
    }

    const title = this.formModel.title.trim();
    if (!this.formModel.imageBase64) {
      this.formError = this.translate.instant('SERVICE_GALLERY_ADMIN.VALIDATION_IMAGE');
      return;
    }
    if (!title) {
      this.formError = this.translate.instant('SERVICE_GALLERY_ADMIN.VALIDATION_TITLE');
      return;
    }

    this.isSaving = true;
    this.formError = null;
    this.statusMessage = null;
    this.cdr.detectChanges();

    try {
      const imagesCollection = collection(this.firestore, 'serviceImages');
      const targetDocRef =
        this.isEditMode && this.formModel.id
          ? doc(this.firestore, `serviceImages/${this.formModel.id}`)
          : doc(imagesCollection);

      await setDoc(targetDocRef, {
        title,
        description: (this.formModel.description ?? '').trim(),
        category: this.formModel.category,
        imageBase64: this.formModel.imageBase64,
        isPublished: !!this.formModel.isPublished,
        createdAt: this.isEditMode ? this.formModel.createdAt ?? serverTimestamp() : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const successKey = this.isEditMode
        ? 'SERVICE_GALLERY_ADMIN.UPDATE_SUCCESS'
        : 'SERVICE_GALLERY_ADMIN.CREATE_SUCCESS';

      this.setStatus('success', this.translate.instant(successKey));
      this.closeFormModal(form);
    } catch (error) {
      console.error('Error saving service image:', error);
      const errorKey = this.isEditMode
        ? 'SERVICE_GALLERY_ADMIN.UPDATE_ERROR'
        : 'SERVICE_GALLERY_ADMIN.CREATE_ERROR';
      this.formError = this.translate.instant(errorKey);
    } finally {
      this.isSaving = false;
      this.cdr.detectChanges();
    }
  }

  async togglePublish(image: ServiceImage): Promise<void> {
    if (!this.isAdmin || !image.id) return;

    this.busyImageId = image.id;
    this.statusMessage = null;
    this.cdr.detectChanges();

    try {
      const docRef = doc(this.firestore, `serviceImages/${image.id}`);
      const nextPublished = !image.isPublished;

      await setDoc(docRef, {
        title: image.title,
        description: image.description ?? '',
        category: image.category,
        imageBase64: image.imageBase64,
        isPublished: nextPublished,
        createdAt: image.createdAt ?? serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const key = nextPublished
        ? 'SERVICE_GALLERY_ADMIN.PUBLISHED_SUCCESS'
        : 'SERVICE_GALLERY_ADMIN.UNPUBLISHED_SUCCESS';
      this.setStatus('success', this.translate.instant(key));
    } catch (error) {
      console.error('Error toggling publish status:', error);
      this.setStatus('error', this.translate.instant('SERVICE_GALLERY_ADMIN.PUBLISH_ERROR'));
    } finally {
      this.busyImageId = null;
      this.cdr.detectChanges();
    }
  }

  requestDelete(image: ServiceImage): void {
    this.imagePendingDelete = image;
    this.cdr.detectChanges();
  }

  cancelDelete(): void {
    if (this.isDeleting) return;
    this.imagePendingDelete = null;
    this.cdr.detectChanges();
  }

  async confirmDelete(): Promise<void> {
    const target = this.imagePendingDelete;
    if (!this.isAdmin || !target?.id) return;

    this.isDeleting = true;
    this.busyImageId = target.id;
    this.statusMessage = null;
    this.cdr.detectChanges();

    try {
      const docRef = doc(this.firestore, `serviceImages/${target.id}`);
      await deleteDoc(docRef);
      this.imagePendingDelete = null;
      this.setStatus('success', this.translate.instant('SERVICE_GALLERY_ADMIN.DELETE_SUCCESS'));
    } catch (error) {
      console.error('Error deleting service image:', error);
      this.setStatus('error', this.translate.instant('SERVICE_GALLERY_ADMIN.DELETE_ERROR'));
    } finally {
      this.isDeleting = false;
      this.busyImageId = null;
      this.cdr.detectChanges();
    }
  }

  openPreview(image: ServiceImage): void {
    this.previewModalImage = image;
  }

  closePreview(): void {
    this.previewModalImage = null;
  }

  async copyUid(): Promise<void> {
    if (!this.currentUserInfo?.uid || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(this.currentUserInfo.uid);
      this.uidCopied = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.uidCopied = false;
        this.cdr.detectChanges();
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.previewModalImage) {
      this.closePreview();
    } else if (this.imagePendingDelete && !this.isDeleting) {
      this.cancelDelete();
    } else if (this.isFormModalOpen && !this.isSaving) {
      this.closeFormModal();
    }
  }

  private createEmptyForm(): PhotoFormModel {
    return {
      title: '',
      description: '',
      category: 'Sunday Service',
      imageBase64: '',
      isPublished: true,
    };
  }

  private resolveImageError(code?: string): string {
    if (code === 'INVALID_IMAGE_TYPE') {
      return this.translate.instant('SERVICE_GALLERY_ADMIN.ERROR_INVALID_FILE');
    }
    if (code === 'RAW_FILE_TOO_LARGE') {
      return this.translate.instant('SERVICE_GALLERY_ADMIN.ERROR_RAW_TOO_LARGE');
    }
    if (code === 'IMAGE_TOO_LARGE') {
      return this.translate.instant('SERVICE_GALLERY_ADMIN.ERROR_IMAGE_TOO_LARGE');
    }
    return this.translate.instant('SERVICE_GALLERY_ADMIN.ERROR_IMAGE_READ');
  }

  private setStatus(type: 'success' | 'error', text: string): void {
    this.statusMessage = { type, text };
  }
}
