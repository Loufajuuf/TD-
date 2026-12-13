package sn.unchk.gestionaccords.config;

import sn.unchk.gestionaccords.entity.Partenaire;
import sn.unchk.gestionaccords.entity.Accord;
import sn.unchk.gestionaccords.repository.PartenaireRepository;
import sn.unchk.gestionaccords.repository.AccordRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner initData(PartenaireRepository partenaires, AccordRepository accords) {
        return args -> {
            if (partenaires.count()==0) {
                Partenaire p = new Partenaire();
                p.setNom("Université partenaire de démonstration");
                p.setPays("Sénégal"); p.setTypeOrganisation("Université");
                p.setEmail("contact@exemple.sn"); p.setTelephone("+221 77 000 00 00");
                partenaires.save(p);
            }
            if (accords.count()==0 && partenaires.count()>0) {
                Accord a = new Accord();
                a.setReference("AC-2026-001"); a.setTitre("Accord de coopération académique");
                a.setDescription("Accord fictif de démonstration à remplacer par les données du projet.");
                a.setDateSignature(LocalDate.now().minusDays(15));
                a.setDateDebut(LocalDate.now().minusDays(10)); a.setDateFin(LocalDate.now().plusYears(2));
                a.setDomaine("Formation et recherche"); a.setStatut("ACTIF");
                a.setPartenaire(partenaires.findAll().get(0)); accords.save(a);
            }
        };
    }
}
