export interface Partenaire {
  id?: number; nom: string; pays?: string; typeOrganisation?: string;
  telephone?: string; email?: string; adresse?: string;
}
export interface Accord {
  id?: number; reference: string; titre: string; description?: string;
  dateSignature: string; dateDebut: string; dateFin: string;
  statut?: string; domaine?: string; partenaire: { id: number; nom?: string };
  partenaireNom?: string;
}
export interface Dashboard {
  totalAccords: number; accordsActifs: number; accordsExpires: number;
  accordsEnAttente: number; totalPartenaires: number;
}
