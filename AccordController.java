package sn.unchk.gestionaccords.controller;
import sn.unchk.gestionaccords.entity.Accord;
import sn.unchk.gestionaccords.service.AccordService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/accords")
public class AccordController {
    private final AccordService service;
    public AccordController(AccordService service){ this.service=service; }
    @GetMapping public List<Accord> all(){ return service.findAll(); }
    @GetMapping("/{id}") public Accord one(@PathVariable Long id){ return service.findById(id); }
    @PostMapping public Accord create(@Valid @RequestBody Accord a){ a.setId(null); return service.save(a); }
    @PutMapping("/{id}") public Accord update(@PathVariable Long id, @Valid @RequestBody Accord a){ a.setId(id); return service.save(a); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id){ service.delete(id); }
}
