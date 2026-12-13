package sn.unchk.gestionaccords.controller;
import sn.unchk.gestionaccords.entity.Partenaire;
import sn.unchk.gestionaccords.service.PartenaireService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/partenaires")
public class PartenaireController {
    private final PartenaireService service;
    public PartenaireController(PartenaireService service){ this.service=service; }
    @GetMapping public List<Partenaire> all(){ return service.findAll(); }
    @GetMapping("/{id}") public Partenaire one(@PathVariable Long id){ return service.findById(id); }
    @PostMapping public Partenaire create(@Valid @RequestBody Partenaire p){ p.setId(null); return service.save(p); }
    @PutMapping("/{id}") public Partenaire update(@PathVariable Long id, @Valid @RequestBody Partenaire p){ p.setId(id); return service.save(p); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ service.delete(id); }
}
