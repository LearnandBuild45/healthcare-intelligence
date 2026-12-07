import { Component, EventEmitter, OnInit, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../core/auth.service';

type AuthMode = 'sign-in' | 'sign-up' | 'forgot' | 'reset' | 'verification';

@Component({
  selector: 'app-auth-screen',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './auth-screen.html',
  styleUrl: './auth-screen.css'
})
export class AuthScreenComponent implements OnInit {
  private readonly auth = inject(AuthService);

  @Output() authenticated = new EventEmitter<void>();

  readonly mode = signal<AuthMode>('sign-in');
  readonly name = signal('');
  readonly email = signal('');
  readonly password = signal('');
  readonly confirmPassword = signal('');
  readonly busy = signal(false);
  readonly error = signal('');
  readonly notice = signal('');

  ngOnInit(): void {
    const match = window.location.pathname.match(/^\/reset-password\/([^/]+)/);
    if (match?.[1]) {
      this.mode.set('reset');
      this.resetToken = decodeURIComponent(match[1]);
    } else if (window.location.pathname === '/reset-password') {
      this.mode.set('forgot');
    }
  }

  private resetToken = '';

  setMode(mode: AuthMode): void {
    this.mode.set(mode);
    this.error.set('');
    this.notice.set('');
  }

  async submit(): Promise<void> {
    this.error.set('');
    this.notice.set('');
    if (this.busy()) return;

    if (this.mode() === 'sign-up' && this.password().length < 12) {
      this.error.set('Use a password with at least 12 characters.');
      return;
    }
    if (this.mode() === 'reset' && this.password() !== this.confirmPassword()) {
      this.error.set('The passwords do not match.');
      return;
    }

    this.busy.set(true);
    try {
      switch (this.mode()) {
        case 'sign-in':
          await this.auth.signIn(this.email().trim(), this.password());
          if (await this.auth.getSession()) {
            this.authenticated.emit();
          } else {
            this.setMode('verification');
            this.notice.set('Please verify your email address before signing in. Check your inbox for the verification link.');
          }
          break;
        case 'sign-up':
          await this.auth.signUp(this.name().trim(), this.email().trim(), this.password());
          this.setMode('verification');
          this.notice.set('Your account request was received. Check your email for a verification link before signing in.');
          break;
        case 'forgot':
          await this.auth.requestPasswordReset(this.email().trim());
          this.notice.set('If an account exists for that email, a password-reset link will be sent.');
          break;
        case 'reset':
          if (!this.resetToken) throw new Error('This password-reset link is missing or invalid. Request a new one.');
          await this.auth.resetPassword(this.resetToken, this.password());
          this.password.set('');
          this.confirmPassword.set('');
          this.setMode('sign-in');
          this.notice.set('Your password has been updated. You can now sign in.');
          break;
        case 'verification':
          this.setMode('sign-in');
          break;
      }
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      this.busy.set(false);
    }
  }
}
