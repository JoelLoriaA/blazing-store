// Intercepta CADA request antes de que llegue al Controller
// Lee el token del header Authorization y valida que sea correcto
package com.blazing.blazingstore.security;

import com.blazing.blazingstore.data.UserDetailsServiceImpl;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {

        // Leer el header Authorization
        String authHeader = request.getHeader("Authorization");

        String token  = null;
        String correo = null;

        // El header debe venir como: "Bearer eyJ..."
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token  = authHeader.substring(7);
            correo = jwtUtil.extraerCorreo(token);
        }

        // Si el token tiene correo y no hay autenticación activa en el contexto
        if (correo != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            UserDetails userDetails = userDetailsService.loadUserByUsername(correo);

            // Validar el token contra el usuario encontrado en BD
            if (jwtUtil.validarToken(token, userDetails)) {

                // Crear el objeto de autenticación con los roles del usuario
                UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()
                    );

                authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request)
                );

                // Registrar la autenticación en el contexto de Spring Security
                // A partir de aquí el request está autenticado
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        // Continuar con el siguiente filtro o llegar al Controller
        chain.doFilter(request, response);
    }
}
