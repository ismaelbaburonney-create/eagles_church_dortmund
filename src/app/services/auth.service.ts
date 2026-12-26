import { Injectable } from '@angular/core';
import { GoogleAuthProvider } from '@angular/fire/auth';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  Auth,
  User,
  authState,
} from '@angular/fire/auth';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn$ = new BehaviorSubject<boolean>(false);
  private admin$ = new BehaviorSubject<boolean>(false);

  currentUser$: Observable<any>;
  constructor(
    private auth: Auth,
    private fireauth: AngularFireAuth,
    private firestore: Firestore,
    private router: Router
  ) {

    // listen to auth changes
    this.currentUser$ = authState(this.auth);

    this.currentUser$.subscribe(async (user: User | null) => {
      const isAdmin = await this.resolveAdminStatus(user);
      this.admin$.next(isAdmin);
    });

    this.fireauth.authState.subscribe(user => {
      if (user) {
        localStorage.setItem('token', 'true');
        this.loggedIn$.next(true);
      } else {
        localStorage.removeItem('token');
        this.loggedIn$.next(false);
        this.admin$.next(false);
      }
    });
  }

  private async resolveAdminStatus(user: User | null): Promise<boolean> {
    if (!user) {
      return false;
    }

    try {
      const tokenResult = await user.getIdTokenResult();
      if (tokenResult.claims['admin'] === true || tokenResult.claims['role'] === 'admin') {
        return true;
      }

      const adminDocRef = doc(this.firestore, 'admins', user.uid);
      const adminSnap = await getDoc(adminDocRef);
      if (adminSnap.exists()) {
        const data = adminSnap.data();
        return data?.['isAdmin'] !== false && data?.['active'] !== false;
      }

      return false;
    } catch (error) {
      console.error('Error verifying administrator permissions:', error);
      return false;
    }
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn$.asObservable();
  }

  /** Emits true only when the authenticated user is an authorized administrator. */
  isAdmin(): Observable<boolean> {
    return this.admin$.asObservable();
  }

  /** Waits for Firebase Auth persistence to settle and returns whether the current user is an admin. */
  async isCurrentUserAdmin(): Promise<boolean> {
    await this.auth.authStateReady();
    const isAdmin = await this.resolveAdminStatus(this.auth.currentUser);
    this.admin$.next(isAdmin);
    return isAdmin;
  }

  isAuthenticatedSync(): boolean {
    return !!this.auth.currentUser;
  }

  /** Returns the currently signed-in user's UID and email, if authenticated. */
  getCurrentUserInfo(): { uid: string; email: string | null } | null {
    const user = this.auth.currentUser;
    if (!user) return null;
    return { uid: user.uid, email: user.email };
  }

  // login method
  login(email: string, password: string) {
    this.fireauth.signInWithEmailAndPassword(email, password)
      .then(res => {
        this.loggedIn$.next(true);   // mark user as logged in
        this.router.navigate(['/home']); // always redirect to home
      })
      .catch(err => {
        alert(err.message);
        this.loggedIn$.next(false);
        this.router.navigate(['/login']);
      });
  }

  // register method
  register(email : string, password : string) {
    this.fireauth.createUserWithEmailAndPassword(email, password).then( res => {
      alert('Registration Successful');
      this.sendEmailForVerification(res.user);
      this.router.navigate(['/login']);
    }, err => {
      alert(err.message);
      this.router.navigate(['/register']);
    })
  }

  // sign out
  logout() {
    this.fireauth.signOut().then( () => {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }, err => {
      alert(err.message);
    })
  }

  // forgot password
  forgotPassword(email : string) {
    this.fireauth.sendPasswordResetEmail(email).then(() => {
      this.router.navigate(['/verify-email']);
    }, err => {
      alert('Something went wrong');
    })
  }

  // email varification
  sendEmailForVerification(user : any) {
    console.log(user);
    user.sendEmailVerification().then((res : any) => {
      this.router.navigate(['/verify-email']);
    }, (err : any) => {
      alert('Something went wrong. Not able to send mail to your email.')
    })
  }

  //sign in with google
  googleSignIn() {
    return this.fireauth.signInWithPopup(new GoogleAuthProvider).then(res => {

      this.router.navigate(['/home']);
      localStorage.setItem('token',JSON.stringify(res.user?.uid));

    }, err => {
      alert(err.message);
    })
  }
}
