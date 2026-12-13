package sn.unchk.gestionaccords.controller;

import sn.unchk.gestionaccords.repository.AccordRepository;
import sn.unchk.gestionaccords.repository.PartenaireRepository;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final AccordRepository accords;
    private final PartenaireRepository partenaires;
    public DashboardController(AccordRepository accords, PartenaireRepository partenaires){
        this.accords=accords; this.partenaires=partenaires;
    }
    @GetMapping public Map<String, Long> stats(){
        var all=accords.findAll();
        long actifs=all.stream().filter(a -> a.getDateFin()!=null && !a.getDateFin().isBefore(LocalDate.now())
            && a.getDateDebut()!=null && !a.getDateDebut().isAfter(LocalDate.now())).count();
        long expires=all.stream().filter(a -> a.getDateFin()!=null && a.getDateFin().isBefore(LocalDate.now())).count();
        long attente=all.stream().filter(a -> a.getDateDebut()!=null && a.getDateDebut().isAfter(LocalDate.now())).count();
        return Map.of("totalAccords",(long)all.size(),"accordsActifs",actifs,"accordsExpires",expires,
            "accordsEnAttente",attente,"totalPartenaires",partenaires.count());
    }
}
