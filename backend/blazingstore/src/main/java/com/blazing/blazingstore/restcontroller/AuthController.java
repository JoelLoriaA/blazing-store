package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.AuthBusiness;
import com.blazing.blazingstore.dto.LoginRequestDTO;
import com.blazing.blazingstore.dto.RegistroRequestDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/auth")
public class AuthController {

    @Autowired
    private AuthBusiness authBusiness;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDTO dto) {
        try {
            return ResponseEntity.ok(authBusiness.login(dto));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/registro")
    public ResponseEntity<?> registro(@RequestBody RegistroRequestDTO dto) {
        try {
            Integer idCliente = authBusiness.registrarCliente(dto);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("idCliente", idCliente, "mensaje", "Cliente registrado exitosamente"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
