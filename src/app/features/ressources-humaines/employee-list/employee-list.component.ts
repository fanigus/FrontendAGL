import { Component, OnInit } from '@angular/core';
import { RHService } from '../services/rh.service';
import { RHStats, Employee, Department, CongeRequest } from '../models/rh.model';
import { MessageService, ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
  providers: [MessageService, ConfirmationService]
})
export class EmployeeListComponent implements OnInit {
showToast: any;
toastMessage: any;
openEditEmployeeModal(_t108: Employee) {
throw new Error('Method not implemented.');
}

  stats: RHStats[] = [];
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  departments: Department[] = [];
  congeRequests: CongeRequest[] = [];

  selectedDepartment: string = 'Tous les départements';
  searchText: string = '';
  
  displayEmployeeDialog: boolean = false;
  displayCongeDialog: boolean = false;
  employeeDialogTitle: string = 'Ajouter un employé';
  selectedEmployee: Employee | null = null;
  isEditMode: boolean = false;

  // Nouvel employé
  newEmployee: Employee = this.initEmployee();

  postes: string[] = [
    'Caissière',
    'Chef de rayon',
    'Vendeuse',
    'Magasinier',
    'Boucher',
    'Boulanger',
    'Responsable RH',
    'Directeur'
  ];

  constructor(
    private rhService: RHService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.loadRHData();
  }
  openNewEmployeeModal() {
    const modal = document.getElementById('employeeModal')!;
  }
  openCongeModal() {
    const modal = document.getElementById('congeModal')!;
  }

  loadRHData(): void {
    // Charger les statistiques
    this.rhService.getRHStats().subscribe(stats => {
      this.stats = stats;
    });

    // Charger les employés
    this.rhService.getEmployees().subscribe(employees => {
      this.employees = employees;
      this.filteredEmployees = employees;
    });

    // Charger les départements
    this.rhService.getDepartments().subscribe(departments => {
      this.departments = departments;
    });

    // Charger les demandes de congé
    this.rhService.getCongeRequests().subscribe(requests => {
      this.congeRequests = requests;
    });
  }

  initEmployee(): Employee {
    return {
      id: 0,
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      poste: '',
      departement: '',
      dateEmbauche: new Date(),
      statut: 'Présent',
      heuresTravaillees: 0,
      initiales: '',
      couleurAvatar: this.getRandomColor()
    };
  }

  getRandomColor(): string {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#ef4444'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  filterByDepartment(departmentName: string): void {
    this.selectedDepartment = departmentName;
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.employees;

    // Filtre par département
    if (this.selectedDepartment !== 'Tous les départements') {
      filtered = filtered.filter(e => e.departement === this.selectedDepartment);
    }

    // Filtre par recherche
    if (this.searchText) {
      const search = this.searchText.toLowerCase();
      filtered = filtered.filter(e => 
        e.nom.toLowerCase().includes(search) ||
        e.prenom.toLowerCase().includes(search) ||
        e.email.toLowerCase().includes(search) ||
        e.poste.toLowerCase().includes(search) ||
        e.departement.toLowerCase().includes(search)
      );
    }

    this.filteredEmployees = filtered;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  openNewEmployeeDialog(): void {
    this.isEditMode = false;
    this.employeeDialogTitle = 'Ajouter un employé';
    this.newEmployee = this.initEmployee();
    this.displayEmployeeDialog = true;
  }

  openEditEmployeeDialog(employee: Employee): void {
    this.isEditMode = true;
    this.employeeDialogTitle = 'Modifier l\'employé';
    this.newEmployee = { ...employee };
    this.displayEmployeeDialog = true;
  }

  saveEmployee(): void {
    // Générer les initiales
    this.newEmployee.initiales = (this.newEmployee.prenom[0] + this.newEmployee.nom[0]).toUpperCase();
    
    if (this.isEditMode) {
      this.rhService.updateEmployee(this.newEmployee).subscribe(success => {
        if (success) {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Employé modifié avec succès'
          });
          this.displayEmployeeDialog = false;
          this.loadRHData();
        }
      });
    } else {
      this.rhService.addEmployee(this.newEmployee).subscribe(success => {
        if (success) {
          this.messageService.add({
            severity: 'success',
            summary: 'Succès',
            detail: 'Employé ajouté avec succès'
          });
          this.displayEmployeeDialog = false;
          this.loadRHData();
        }
      });
    }
  }


  deleteEmployee(employee: Employee): void {
    this.confirmationService.confirm({
      message: `Êtes-vous sûr de vouloir supprimer "${employee.prenom} ${employee.nom}" ?`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Oui, supprimer',
      rejectLabel: 'Annuler',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.rhService.deleteEmployee(employee.id).subscribe(success => {
          if (success) {
            this.messageService.add({
              severity: 'success',
              summary: 'Succès',
              detail: 'Employé supprimé avec succès'
            });
            this.loadRHData();
          }
        });
      }
    });
  }

  openCongeDialog(): void {
    this.displayCongeDialog = true;
  }

  approveCongeRequest(request: CongeRequest): void {
    this.rhService.updateCongeRequest(request.id, 'Approuvé').subscribe(success => {
      if (success) {
        this.messageService.add({
          severity: 'success',
          summary: 'Approuvé',
          detail: `Congé de ${request.employe} approuvé`
        });
        this.loadRHData();
      }
    });
  }

  rejectCongeRequest(request: CongeRequest): void {
    this.rhService.updateCongeRequest(request.id, 'Refusé').subscribe(success => {
      if (success) {
        this.messageService.add({
          severity: 'info',
          summary: 'Refusé',
          detail: `Congé de ${request.employe} refusé`
        });
        this.loadRHData();
      }
    });
  }

  getStatusSeverity(status: string): string {
    switch (status) {
      case 'Présent':
        return 'success';
      case 'En congé':
        return 'warning';
      case 'Absent':
        return 'danger';
      case 'Arrêt maladie':
        return 'danger';
      default:
        return 'info';
    }
  }

  getCongeStatusSeverity(status: string): string {
    switch (status) {
      case 'Approuvé':
        return 'success';
      case 'En attente':
        return 'warning';
      case 'Refusé':
        return 'danger';
      default:
        return 'info';
    }
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date));
  }

  exportEmployees(): void {
    this.messageService.add({
      severity: 'info',
      summary: 'Export en cours',
      detail: 'La liste des employés est en cours d\'export...'
    });
  }
}