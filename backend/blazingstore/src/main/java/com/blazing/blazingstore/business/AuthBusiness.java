package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.ClienteSPData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Usuario;
import com.blazing.blazingstore.dto.LoginRequestDTO;
import com.blazing.blazingstore.dto.LoginResponseDTO;
import com.blazing.blazingstore.dto.RegistroRequestDTO;
import com.blazing.blazingstore.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthBusiness {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UsuarioData usuarioData;

    @Autowired
    private ClienteSPData clienteSPData;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public LoginResponseDTO login(LoginRequestDTO dto) {
        Authentication auth = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(dto.getCorreo(), dto.getPassword())
        );

        UserDetails userDetails = (UserDetails) auth.getPrincipal();
        String token = jwtUtil.generarToken(userDetails.getUsername());

        Usuario usuario = usuarioData.findByCorreo(dto.getCorreo())
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        String rol = userDetails.getAuthorities().stream()
            .findFirst()
            .map(a -> a.getAuthority())
            .orElse("CLIENTE");

        return new LoginResponseDTO(token, usuario.getCorreo(), usuario.getNombre(), rol);
    }

    @Transactional
    public Integer registrarCliente(RegistroRequestDTO dto) {
        if (usuarioData.existsByCorreo(dto.getCorreo())) {
            throw new RuntimeException("El correo ya está registrado: " + dto.getCorreo());
        }
        return clienteSPData.registrarCliente(
            dto.getNombre(),
            dto.getCorreo(),
            passwordEncoder.encode(dto.getPassword()),
            dto.getCedula(),
            dto.getTelefono()
        );
    }
}
