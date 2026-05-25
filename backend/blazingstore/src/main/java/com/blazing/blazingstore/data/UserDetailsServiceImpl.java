// Puente entre tu base de datos y Spring Security
// Spring Security llama loadUserByUsername en cada login
package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UsuarioData usuarioData;

    @Override
    public UserDetails loadUserByUsername(String correo) throws UsernameNotFoundException {

        // Busca el usuario por correo en la base de datos
        Usuario usuario = usuarioData.findByCorreo(correo)
            .orElseThrow(() -> new UsernameNotFoundException(
                "Usuario no encontrado con correo: " + correo));

        // Verifica que el usuario esté activo
        if (!usuario.getActivo()) {
            throw new UsernameNotFoundException("Usuario inactivo: " + correo);
        }

        // Convierte los Rol del dominio a GrantedAuthority de Spring Security
        // Ejemplo: "ROLE_ADMIN" → SimpleGrantedAuthority("ROLE_ADMIN")
        List<GrantedAuthority> authorities = usuario.getRoles().stream()
            .map(rol -> new SimpleGrantedAuthority(rol.getNombre()))
            .collect(Collectors.toList());

        // Retorna el UserDetails que Spring Security entiende
        return new User(
            usuario.getCorreo(),
            usuario.getPassword(),
            authorities
        );
    }
}

