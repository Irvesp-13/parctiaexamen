package utez.edu.mx.disserver.controller;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.disserver.server.DiscountService;
import utez.edu.mx.disserver.utils.APIResponse;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class DiscountController {

    private final DiscountService service;

    public DiscountController(DiscountService service) {
        this.service = service;
    }

    @PostMapping("/descuento")
    public ResponseEntity<APIResponse> calcular(@RequestBody DiscountDTO dto) {

        double result = dto.getMoney() - (dto.getMoney() * (dto.getDiscount() / 100.0));

        APIResponse response = new APIResponse(
                "OK",
                result,
                HttpStatus.OK
        );

        return ResponseEntity.ok(response);
    }
}
