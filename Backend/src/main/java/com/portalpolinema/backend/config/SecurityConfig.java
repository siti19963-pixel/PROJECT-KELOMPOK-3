
package com.portalpolinema.backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.portalpolinema.backend.auth.CustomUserDetailsService;
import com.portalpolinema.backend.auth.JwtAuthFilter;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;
    private final CustomUserDetailsService userDetailsService;

    // ==========================================
    // SECURITY FILTER CHAIN
    // ==========================================

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
                .csrf(csrf -> csrf.disable())

                .cors(Customizer.withDefaults())

                .headers(headers ->
                        headers.frameOptions(frame -> frame.disable())
                )

                .authorizeHttpRequests(auth -> auth

                        // ==========================================
                        // OPTIONS
                        // ==========================================

                        .requestMatchers(HttpMethod.OPTIONS, "/**")
                        .permitAll()

                        // ==========================================
                        // DOWNLOAD DAN UPLOAD
                        // ==========================================

                        .requestMatchers("/api/download/**")
                        .permitAll()

                        .requestMatchers("/api/uploads/**")
                        .permitAll()

                        .requestMatchers("/uploads/**")
                        .permitAll()

                        // ==========================================
                        // AUTHENTICATION
                        // ==========================================

                        .requestMatchers("/api/auth/login")
                        .permitAll()

                        // ==========================================
                        // GALERI KAMPUS
                        // GET      : PUBLIK
                        // POST     : SUPER ADMIN
                        // PUT      : SUPER ADMIN
                        // DELETE   : SUPER ADMIN
                        // ==========================================

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/galeri",
                                "/api/galeri/**"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/galeri",
                                "/api/galeri/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/galeri",
                                "/api/galeri/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/galeri",
                                "/api/galeri/**"
                        ).hasRole("super_admin")

                        // ==========================================
                        // KEUNGGULAN KAMPUS
                        // GET      : PUBLIK
                        // POST     : SUPER ADMIN
                        // PUT      : SUPER ADMIN
                        // DELETE   : SUPER ADMIN
                        // ==========================================

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/keunggulan",
                                "/api/keunggulan/**"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/keunggulan",
                                "/api/keunggulan/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/keunggulan",
                                "/api/keunggulan/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/keunggulan",
                                "/api/keunggulan/**"
                        ).hasRole("super_admin")

                        // ==========================================
                        // PRESTASI KAMPUS
                        // GET      : PUBLIK
                        // POST     : SUPER ADMIN
                        // PUT      : SUPER ADMIN
                        // DELETE   : SUPER ADMIN
                        // ==========================================

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/prestasi",
                                "/api/prestasi/**"
                        ).permitAll()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/prestasi",
                                "/api/prestasi/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/prestasi",
                                "/api/prestasi/**"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/prestasi",
                                "/api/prestasi/**"
                        ).hasRole("super_admin")

                        // ==========================================
                        // APPROVAL REQUEST
                        // ==========================================

                        .requestMatchers(
                                "/api/*/approvalRequest/**"
                        ).authenticated()

                        // ==========================================
                        // PUBLIC MODULES (ATURAN LAMA)
                        // ==========================================

                        .requestMatchers("/api/prodi/**")
                        .permitAll()

                        .requestMatchers("/api/pengumuman/**")
                        .permitAll()

                        .requestMatchers("/api/berita/**")
                        .permitAll()

                        .requestMatchers("/api/pmb/**")
                        .permitAll()

                        .requestMatchers("/api/kalender_akademik/**")
                        .permitAll()

                        .requestMatchers("/api/kurikulum/**")
                        .permitAll()

                        .requestMatchers("/api/mata-kuliah/**")
                        .permitAll()

                        .requestMatchers("/api/dosen/**")
                        .permitAll()

                        // ==========================================
                        // APPROVAL REQUEST
                        // AKSES DIBATASI PER OPERASI
                        // ==========================================

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/approvalRequest/**"
                        ).authenticated()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/approvalRequest"
                        ).authenticated()

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/approvalRequest/*/approve/*"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/approvalRequest/*/approve-update/*"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/approvalRequest/*/reject"
                        ).hasRole("super_admin")

                        .requestMatchers(
                                HttpMethod.PUT,
                                "/api/approvalRequest/*/update"
                        ).authenticated()

                        .requestMatchers(
                                HttpMethod.DELETE,
                                "/api/approvalRequest/**"
                        ).authenticated()

                        // ==========================================
                        // ERROR PAGE
                        // ==========================================

                        .requestMatchers("/error")
                        .permitAll()

                        // ==========================================
                        // DEFAULT
                        // SELAIN ATURAN DI ATAS HARUS LOGIN
                        // ==========================================

                        .anyRequest()
                        .authenticated()
                )

                // ==========================================
                // SESSION MANAGEMENT
                // ==========================================

                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                // ==========================================
                // AUTHENTICATION PROVIDER
                // ==========================================

                .authenticationProvider(authenticationProvider())

                // ==========================================
                // JWT FILTER
                // ==========================================

                .addFilterBefore(
                        jwtAuthFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

    // ==========================================
    // AUTHENTICATION PROVIDER
    // ==========================================

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {

        DaoAuthenticationProvider authProvider =
                new DaoAuthenticationProvider(userDetailsService);

        authProvider.setPasswordEncoder(passwordEncoder());

        return authProvider;
    }

    // ==========================================
    // AUTHENTICATION MANAGER
    // ==========================================

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {

        return config.getAuthenticationManager();
    }

    // ==========================================
    // PASSWORD ENCODER
    // ==========================================

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }

    // ==========================================
    // CORS CONFIGURATION
    // ==========================================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        config.setAllowedOrigins(
                List.of("http://localhost:4200")
        );

        config.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "OPTIONS"
                )
        );

        config.setAllowedHeaders(
                List.of("*")
        );

        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",
                config
        );

        return source;
    }
}
