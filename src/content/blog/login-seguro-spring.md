---
titulo: "Login seguro no Spring: quem faz o quê?"
resumo: "BCrypt, JWT e Spring Security: o papel de cada peça quando alguém faz login numa API Spring Boot."
data: 2026-12-19
tags: ["spring", "seguranca", "jwt", "backend"]
---

Você já parou para pensar no que acontece de verdade quando alguém faz login numa API Spring Boot? Muita gente mistura as peças: usa JWT achando que ele protege a senha, ou acha que o Spring Security "já faz tudo sozinho". Na prática, são **três peças, cada uma com o seu papel**.

## O problema

Uma API precisa responder a três perguntas, e cada uma tem uma ferramenta diferente:

1. **Como guardar a senha** sem que um vazamento do banco exponha todo mundo?
2. **Como o servidor lembra quem é você** nas próximas requisições, sem guardar sessão?
3. **Quem decide** se aquela requisição pode ou não passar?

Misturar essas responsabilidades é a origem de boa parte das falhas de segurança em login.

## As três peças

### 1. BCrypt: o triturador de senha

O BCrypt transforma a senha em um **hash com salt**. O salt é um tempero aleatório, diferente a cada senha, que impede ataques com tabelas prontas. O processo **não tem volta**: não existe "descriptografar" o hash.

```text
"1234"  ->  $2a$10$N9qo8uLOickgx2ZMRZoMye...
```

Se o banco vazar, quem pegar os hashes não lê as senhas. No login, o Spring não compara texto com texto: ele **gera o hash da senha digitada e confere** com o que está guardado.

### 2. JWT: o crachá digital

JWT significa *JSON Web Token*. É um crachá assinado, em três partes separadas por ponto:

- **header:** o tipo do token e o algoritmo da assinatura.
- **payload:** quem é você (por exemplo, o e-mail) e até quando o token vale (`exp`).
- **assinatura:** o selo contra falsificação, calculado com uma chave secreta que só o servidor conhece.

Com ele, o servidor **não precisa guardar sessão**: basta conferir a assinatura a cada requisição.

### 3. Spring Security: o porteiro

É um **filtro** que roda antes da sua rota. Ele lê o header `Authorization: Bearer <token>`, confere o crachá e decide: libera a rota, ou responde **401** (sem login) ou **403** (sem permissão).

## Como implementar

Primeiro, o `PasswordEncoder` e o cadastro, que guarda só o hash:

```java
@Bean
PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}

// no cadastro
usuario.setSenha(passwordEncoder.encode(dto.senha()));
```

No login, o BCrypt confere a senha e a API emite o token (exemplo com a biblioteca `java-jwt`):

```java
public String login(LoginDto dto) {
    Usuario usuario = repository.findByEmail(dto.email())
            .orElseThrow(() -> new CredenciaisInvalidasException());

    if (!passwordEncoder.matches(dto.senha(), usuario.getSenha())) {
        throw new CredenciaisInvalidasException();
    }

    return JWT.create()
            .withIssuer("minha-api")
            .withSubject(usuario.getEmail())
            .withExpiresAt(Instant.now().plus(2, ChronoUnit.HOURS))
            .sign(Algorithm.HMAC256(segredo));
}
```

O porteiro é um filtro que valida o token em cada requisição:

```java
@Component
public class FiltroJwt extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        String header = request.getHeader("Authorization");

        if (header != null && header.startsWith("Bearer ")) {
            try {
                String email = JWT.require(Algorithm.HMAC256(segredo))
                        .withIssuer("minha-api")
                        .build()
                        .verify(header.substring(7))
                        .getSubject();

                UserDetails usuario = userDetailsService.loadUserByUsername(email);
                var auth = new UsernamePasswordAuthenticationToken(usuario, null, usuario.getAuthorities());
                SecurityContextHolder.getContext().setAuthentication(auth);
            } catch (JWTVerificationException e) {
                // token inválido ou expirado: segue sem autenticação
            }
        }
        chain.doFilter(request, response);
    }
}
```

E a configuração diz quais rotas são públicas e quais exigem login ou papel específico:

```java
@Bean
SecurityFilterChain filtro(HttpSecurity http, FiltroJwt filtroJwt) throws Exception {
    return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                    .requestMatchers(HttpMethod.POST, "/auth/login", "/usuarios").permitAll()
                    .requestMatchers("/admin/**").hasRole("ADMIN")
                    .anyRequest().authenticated())
            .addFilterBefore(filtroJwt, UsernamePasswordAuthenticationFilter.class)
            .build();
}
```

## Detalhes que fazem diferença

- **401 e 403 não são a mesma coisa.** **401** é "não sei quem você é" (sem token ou token inválido). **403** é "sei quem você é, mas você não pode isso". Sem configuração extra, o Spring costuma devolver 403 também para quem não está logado em APIs sem sessão. Defina um `AuthenticationEntryPoint` para responder 401 de verdade.
- **A assinatura do JWT garante integridade, não sigilo.** O payload é só codificado em Base64: **qualquer pessoa consegue ler**. Nunca coloque senha ou dado sensível nele.
- **Validade curta.** Use `exp` com poucas horas (ou minutos, com *refresh token*). Token que nunca expira é uma chave perdida para sempre.
- **HTTPS em produção.** O token viaja no header: sem HTTPS, qualquer pessoa na rede pode copiá-lo.
- **Mesma mensagem para erro de e-mail e de senha.** Responder "usuário não encontrado" separado de "senha errada" ajuda quem tenta descobrir contas existentes.
- **O segredo fica fora do código.** Leia a chave de uma variável de ambiente, nunca do repositório.

> **Resumo:** o **BCrypt guarda** a senha sem volta, o **JWT identifica** quem faz a requisição e o **Spring Security decide** quem passa. Cada um no seu papel.

Esse mesmo cuidado de não confiar cegamente no cliente vale para pagamentos. Veja o post sobre [Idempotency-Key](../idempotency-key/).
