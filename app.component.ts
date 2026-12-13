import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { Accord, Partenaire, Dashboard } from './models';

@Component({
 selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule],
 templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  api = inject(ApiService); auth = inject(AuthService);
  page = 'dashboard'; error = ''; success = ''; loading = false;
  username = 'admin'; password = 'admin123';
  stats: Dashboard = {totalAccords:0,accordsActifs:0,accordsExpires:0,accordsEnAttente:0,totalPartenaires:0};
  accords: Accord[] = []; partenaires: Partenaire[] = [];
  search = ''; statusFilter = 'TOUS';
  editingPartenaire: Partenaire | null = null;
  editingAccord: Accord | null = null;
  partenaireForm: Partenaire = this.emptyPartenaire();
  accordForm: Accord = this.emptyAccord();

  ngOnInit(): void { if (this.auth.isLoggedIn) this.loadAll(); }
  emptyPartenaire(): Partenaire { return {nom:'',pays:'',typeOrganisation:'',telephone:'',email:'',adresse:''}; }
  emptyAccord(): Accord { return {reference:'',titre:'',description:'',dateSignature:'',dateDebut:'',dateFin:'',statut:'',domaine:'',partenaire:{id:0}}; }

  login(): void {
    this.error = ''; this.auth.login(this.username, this.password);
    this.api.dashboard().subscribe({
      next: () => { this.loadAll(); this.success = 'Connexion réussie.'; },
      error: () => { this.auth.logout(); this.error = 'Identifiants incorrects ou serveur indisponible.'; }
    });
  }
  logout(): void { this.auth.logout(); this.page='dashboard'; this.error=''; }
  loadAll(): void {
    this.loading=true;
    this.api.dashboard().subscribe({next:v=>this.stats=v,error:e=>this.handleError(e)});
    this.api.accords().subscribe({next:v=>this.accords=v,error:e=>this.handleError(e)});
    this.api.partenaires().subscribe({next:v=>{this.partenaires=v;this.loading=false;},error:e=>{this.loading=false;this.handleError(e);}});
  }
  navigate(p: string): void { this.page=p; this.error=''; this.success=''; }
  handleError(e: any): void { this.error=e?.error?.message || 'Une erreur est survenue. Vérifie le serveur et les données.'; }
  savePartenaire(): void {
    if (!this.partenaireForm.nom.trim()) { this.error='Le nom du partenaire est obligatoire.'; return; }
    this.api.savePartenaire(this.partenaireForm).subscribe({next:()=>{this.success='Partenaire enregistré.';this.resetPartenaire();this.loadAll();},error:e=>this.handleError(e)});
  }
  editPartenaire(p: Partenaire): void { this.partenaireForm={...p}; this.editingPartenaire=p; this.navigate('partenaires'); }
  resetPartenaire(): void { this.partenaireForm=this.emptyPartenaire(); this.editingPartenaire=null; }
  removePartenaire(p: Partenaire): void {
    if (!p.id || !confirm(`Supprimer ${p.nom} ?`)) return;
    this.api.deletePartenaire(p.id).subscribe({next:()=>{this.success='Partenaire supprimé.';this.loadAll();},error:e=>this.handleError(e)});
  }
  saveAccord(): void {
    if (!this.accordForm.reference.trim() || !this.accordForm.titre.trim() || !this.accordForm.partenaire.id) {
      this.error='La référence, le titre et le partenaire sont obligatoires.'; return;
    }
    if (this.accordForm.dateDebut && this.accordForm.dateFin && this.accordForm.dateFin < this.accordForm.dateDebut) {
      this.error='La date de fin doit être postérieure à la date de début.'; return;
    }
    this.api.saveAccord(this.accordForm).subscribe({next:()=>{this.success='Accord enregistré.';this.resetAccord();this.loadAll();},error:e=>this.handleError(e)});
  }
  editAccord(a: Accord): void {
    this.accordForm={...a, partenaire:{id:a.partenaire.id}}; this.editingAccord=a; this.navigate('accord-form');
  }
  resetAccord(): void { this.accordForm=this.emptyAccord(); this.editingAccord=null; }
  removeAccord(a: Accord): void {
    if (!a.id || !confirm(`Supprimer l'accord ${a.reference} ?`)) return;
    this.api.deleteAccord(a.id).subscribe({next:()=>{this.success='Accord supprimé.';this.loadAll();},error:e=>this.handleError(e)});
  }
  get filteredAccords(): Accord[] {
    const q=this.search.toLowerCase();
    return this.accords.filter(a=>{
      const matches=[a.reference,a.titre,a.domaine||'',a.partenaire?.nom||''].join(' ').toLowerCase().includes(q);
      const status=this.statusFilter==='TOUS' || this.getStatus(a)===this.statusFilter;
      return matches && status;
    });
  }
  getStatus(a: Accord): string {
    const today=new Date().toISOString().slice(0,10);
    if (a.dateFin < today) return 'EXPIRE';
    if (a.dateDebut > today) return 'EN_ATTENTE';
    return 'ACTIF';
  }
  partnerName(id: number): string { return this.partenaires.find(p=>p.id===id)?.nom || 'Partenaire'; }
}
