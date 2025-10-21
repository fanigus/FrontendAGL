import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../services/login.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers: [MessageService]
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  returnUrl: string = '/dashboard';
  passwordVisible = false;

  // Comptes de démo
  demoAccounts = [
    { email: 'admin@supermarche.ci', password: 'admin123', role: 'Administrateur' },
    { email: 'manager@supermarche.ci', password: 'manager123', role: 'Manager' },
    { email: 'employe@supermarche.ci', password: 'employe123', role: 'Employé' }
  ];
toastType: any;
toastMessage: any;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private loginService: LoginService,
  ) {}

  ngOnInit(): void {
    // Si l'utilisateur est déjà connecté, rediriger vers le dashboard
    if (this.loginService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    // Initialiser le formulaire
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });

    // Récupérer l'URL de retour
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  // Getter pour faciliter l'accès aux champs du formulaire
  get f() {
    return this.loginForm.controls;
  }

  // Soumettre le formulaire
  onSubmit(): void {
  
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.loading = true;
    this.router.navigate(['']);

    // this.loginService.login(this.loginForm.value).subscribe({
    //   next: (response) => {
    //     if (response.success) {
    //       this.messageService.add({
    //         severity: 'success',
    //         summary: 'Connexion réussie',
    //         detail: `Bienvenue ${response.user?.prenom} !`
    //       });
          
    //       // Rediriger après un court délai
    //       setTimeout(() => {
    //         this.router.navigate([this.returnUrl]);
    //       }, 1000);
    //     } else {
    //       this.messageService.add({
    //         severity: 'error',
    //         summary: 'Erreur de connexion',
    //         detail: response.message || 'Email ou mot de passe incorrect'
    //       });
    //       this.loading = false;
    //     }
    //   },
    //   error: (error) => {
    //     this.messageService.add({
    //       severity: 'error',
    //       summary: 'Erreur',
    //       detail: 'Une erreur est survenue lors de la connexion'
    //     });
    //     this.loading = false;
    //   }
    // });
  }

  // Marquer tous les champs comme touchés pour afficher les erreurs
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  // Basculer la visibilité du mot de passe
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  // Remplir le formulaire avec un compte démo
  useDemoAccount(account: { email: string; password: string }): void {
    this.loginForm.patchValue({
      email: account.email,
      password: account.password
    });
  }
}