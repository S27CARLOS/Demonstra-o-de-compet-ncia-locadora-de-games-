<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Locadora de Video Games</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, Helvetica, sans-serif;
    }

    body {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    /* CONTAINER PRINCIPAL */
    .container {
      width: 100%;
      max-width: 450px;
      margin: 20px;
    }

    /* CARDS DE LOGIN/CADASTRO */
    .card {
      background: white;
      padding: 40px;
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      display: none;
      animation: fadeIn 0.5s ease;
    }

    .card.active {
      display: block;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    h1 {
      text-align: center;
      margin-bottom: 10px;
      color: #333;
      font-size: 28px;
    }

    .descricao {
      text-align: center;
      margin-bottom: 30px;
      color: #666;
      font-size: 14px;
    }

    .grupo {
      margin-bottom: 20px;
    }

    .grupo label {
      display: block;
      margin-bottom: 8px;
      font-weight: bold;
      color: #333;
      font-size: 14px;
    }

    .grupo input {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 14px;
      transition: all 0.3s ease;
      outline: none;
    }

    .grupo input:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .btn {
      width: 100%;
      padding: 14px;
      border: none;
      border-radius: 10px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
      color: white;
    }

    .btn-login {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .btn-login:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    .btn-cadastro {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    }

    .btn-cadastro:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(67, 233, 123, 0.4);
    }

    .link {
      text-align: center;
      margin-top: 20px;
      color: #667eea;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .link:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    /* MENSAGENS DE ERRO/SUCESSO */
    .mensagem {
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 20px;
      text-align: center;
      font-size: 14px;
      display: none;
    }

    .mensagem.sucesso {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
      display: block;
    }

    .mensagem.erro {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
      display: block;
    }

    /* DASHBOARD */
    .dashboard {
      display: none;
      padding: 30px;
      background: #f5f5f5;
      min-height: 100vh;
    }

    .dashboard.active {
      display: block;
    }

    .topo {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      background: white;
      padding: 20px;
      border-radius: 15px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .topo h1 {
      margin: 0;
      font-size: 24px;
    }

    .logout {
      background: #dc2626;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.3s ease;
    }

    .logout:hover {
      background: #b91c1c;
      transform: translateY(-2px);
    }

    .menu {
      display: flex;
      gap: 15px;
    }

    .menu button {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      color: white;
      padding: 10px 20px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.3s ease;
    }

    .menu button:hover {
      transform: translateY(-2px);
    }

    .games {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 25px;
    }

    .game-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    .game-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }

    .game-card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }

    .game-info {
      padding: 20px;
    }

    .game-info h2 {
      margin-bottom: 10px;
      color: #333;
      font-size: 20px;
    }

    .game-info p {
      color: #666;
      margin-bottom: 15px;
      font-size: 14px;
    }

    .btn-locar {
      width: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 12px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: bold;
      transition: all 0.3s ease;
    }

    .btn-locar:hover {
      transform: translateY(-2px);
    }

    /* MODAL */
    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: none;
      justify-content: center;
      align-items: center;
      padding: 20px;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      width: 100%;
      max-width: 500px;
      border-radius: 20px;
      padding: 30px;
      position: relative;
      animation: fadeIn 0.3s ease;
    }

    .imagem-modal {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 15px;
      margin-bottom: 20px;
    }

    .fechar {
      position: absolute;
      top: 15px;
      right: 20px;
      font-size: 24px;
      cursor: pointer;
      font-weight: bold;
      color: #999;
      transition: all 0.3s ease;
    }

    .fechar:hover {
      color: #333;
    }
  </style>
</head>

<body>
  <!-- SISTEMA DE LOGIN/CADASTRO -->
  <div class="container">
    <!-- TELA DE LOGIN -->
    <div class="card active" id="telaLogin">
      <h1>Login</h1>
      <p class="descricao">Entre na sua conta</p>
      
      <div id="loginMensagem" class="mensagem"></div>
      
      <form id="formLogin">
        <div class="grupo">
          <label>E-mail</label>
          <input type="email" id="emailLogin" placeholder="Digite seu e-mail" required>
        </div>

        <div class="grupo">
          <label>Senha</label>
          <input type="password" id="senhaLogin" placeholder="Digite sua senha" required>
        </div>

        <button type="submit" class="btn btn-login">Entrar</button>
      </form>

      <div class="link" onclick="abrirCadastro()">
        Não possui cadastro? Cadastre-se
      </div>
    </div>

    <!-- TELA DE CADASTRO -->
    <div class="card" id="telaCadastro">
      <h1>Cadastro</h1>
      <p class="descricao">Crie sua conta gratuitamente</p>
      
      <div id="cadastroMensagem" class="mensagem"></div>
      
      <form id="formCadastro">
        <div class="grupo">
          <label>Nome Completo</label>
          <input type="text" id="nomeCadastro" placeholder="Digite seu nome" required>
        </div>

        <div class="grupo">
          <label>E-mail</label>
          <input type="email" id="emailCadastro" placeholder="Digite seu e-mail" required>
        </div>

        <div class="grupo">
          <label>Senha</label>
          <input type="password" id="senhaCadastro" placeholder="Digite sua senha" required>
        </div>

        <div class="grupo">
          <label>Confirmar Senha</label>
          <input type="password" id="confirmarSenha" placeholder="Confirme sua senha" required>
        </div>

        <button type="submit" class="btn btn-cadastro">Cadastrar</button>
      </form>

      <div class="link" onclick="voltarLogin()">
        Voltar para Login
      </div>
    </div>
  </div>

  <!-- DASHBOARD PRINCIPAL -->
  <div class="dashboard" id="dashboard">
    <div class="topo">
      <h1>🎮 Locadora de Games</h1>
      <div class="menu">
        <button onclick="abrirLocacoes()">📋 Minhas Locações</button>
        <button class="logout" onclick="logout()">🚪 Sair</button>
      </div>
    </div>

    <div class="games" id="listaGames">
      <!-- GAMES -->
      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400">
        <div class="game-info">
          <h2>God of War Ragnarök</h2>
          <p>🎮 PlayStation 5 | ⭐ Ação/Aventura</p>
          <button class="btn-locar" onclick="locarGame('God of War Ragnarök')">🎮 Alugar Agora</button>
        </div>
      </div>

      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400">
        <div class="game-info">
          <h2>EA Sports FC 25</h2>
          <p>🎮 Xbox Series X | ⭐ Esportes</p>
          <button class="btn-locar" onclick="locarGame('EA Sports FC 25')">🎮 Alugar Agora</button>
        </div>
      </div>

      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400">
        <div class="game-info">
          <h2>Call of Duty</h2>
          <p>🎮 PC/PS5 | ⭐ FPS/Ação</p>
          <button class="btn-locar" onclick="locarGame('Call of Duty')">🎮 Alugar Agora</button>
        </div>
      </div>

      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400">
        <div class="game-info">
          <h2>Grand Theft Auto V</h2>
          <p>🎮 Multiplataforma | ⭐ Mundo Aberto</p>
          <button class="btn-locar" onclick="abrirDetalhes('GTA V', 'R$ 25,00', '7 dias', 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400')">📖 Ver Detalhes</button>
        </div>
      </div>

      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1542751110-97427bbecf20?w=400">
        <div class="game-info">
          <h2>Minecraft</h2>
          <p>🎮 PC/Xbox | ⭐ Construção</p>
          <button class="btn-locar" onclick="abrirDetalhes('Minecraft', 'R$ 15,00', '15 dias', 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=400')">📖 Ver Detalhes</button>
        </div>
      </div>

      <div class="game-card">
        <img src="https://images.unsplash.com/photo-1511882150382-421056c89033?w=400">
        <div class="game-info">
          <h2>The Last of Us</h2>
          <p>🎮 PlayStation 5 | ⭐ Sobrevivência</p>
          <button class="btn-locar" onclick="abrirDetalhes('The Last of Us', 'R$ 30,00', '5 dias', 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=400')">📖 Ver Detalhes</button>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL DETALHES -->
  <div id="modalDetalhes" class="modal">
    <div class="modal-content">
      <span class="fechar" onclick="fecharDetalhes()">✕</span>
      <img id="imagemGame" class="imagem-modal">
      <h1 id="tituloGame"></h1>
      <p><strong>💰 Preço da locação:</strong> <span id="precoGame"></span></p>
      <p><strong>⏱️ Tempo de locação:</strong> <span id="tempoGame"></span></p>
      <button class="btn-locar" onclick="alugarGame()">✅ Confirmar Aluguel</button>
    </div>
  </div>

  <!-- MINHAS LOCAÇÕES -->
  <div class="dashboard" id="minhasLocacoes">
    <div class="topo">
      <h1>📋 Minhas Locações</h1>
      <button class="logout" onclick="voltarDashboard()">← Voltar</button>
    </div>
    <div id="listaLocacoes" class="games"></div>
  </div>

  <script>
    // ==================== BANCO DE DADOS SIMULADO ====================
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    // ==================== FUNÇÕES DE TELA ====================
    const container = document.querySelector(".container");
    const telaLogin = document.getElementById("telaLogin");
    const telaCadastro = document.getElementById("telaCadastro");
    const dashboard = document.getElementById("dashboard");
    const minhasLocacoes = document.getElementById("minhasLocacoes");
    const listaLocacoes = document.getElementById("listaLocacoes");

    // Abrir cadastro
    function abrirCadastro() {
      telaLogin.classList.remove("active");
      telaCadastro.classList.add("active");
      limparMensagens();
    }

    // Voltar login
    function voltarLogin() {
      telaCadastro.classList.remove("active");
      telaLogin.classList.add("active");
      limparMensagens();
    }

    // Limpar mensagens
    function limparMensagens() {
      document.getElementById("loginMensagem").className = "mensagem";
      document.getElementById("cadastroMensagem").className = "mensagem";
    }

    // ==================== SISTEMA DE CADASTRO ====================
    document.getElementById("formCadastro").addEventListener("submit", function(event) {
      event.preventDefault();

      const nome = document.getElementById("nomeCadastro").value;
      const email = document.getElementById("emailCadastro").value;
      const senha = document.getElementById("senhaCadastro").value;
      const confirmarSenha = document.getElementById("confirmarSenha").value;
      const mensagemDiv = document.getElementById("cadastroMensagem");

      // Validações
      if (!nome || !email || !senha) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ Por favor, preencha todos os campos!";
        return;
      }

      if (senha !== confirmarSenha) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ As senhas não coincidem!";
        return;
      }

      if (senha.length < 4) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ A senha deve ter no mínimo 4 caracteres!";
        return;
      }

      // Verificar se usuário já existe
      const usuarioExistente = usuarios.find(u => u.email === email);
      if (usuarioExistente) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ Este e-mail já está cadastrado!";
        return;
      }

      // VULNERABILIDADE: Senha em texto plano (para fins educacionais)
      const novoUsuario = {
        id: usuarios.length + 1,
        nome: nome,
        email: email,
        senha: senha // ATENÇÃO: Vulnerabilidade - senha em texto plano!
      };

      usuarios.push(novoUsuario);
      localStorage.setItem('usuarios', JSON.stringify(usuarios));

      // Sucesso
      mensagemDiv.className = "mensagem sucesso";
      mensagemDiv.innerText = "✅ Cadastro realizado com sucesso! Faça login.";

      // Limpar formulário
      document.getElementById("formCadastro").reset();

      // Voltar para login após 1.5 segundos
      setTimeout(() => {
        voltarLogin();
      }, 1500);
    });

    // ==================== SISTEMA DE LOGIN ====================
    document.getElementById("formLogin").addEventListener("submit", function(event) {
      event.preventDefault();

      const email = document.getElementById("emailLogin").value;
      const senha = document.getElementById("senhaLogin").value;
      const mensagemDiv = document.getElementById("loginMensagem");

      if (!email || !senha) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ Por favor, preencha todos os campos!";
        return;
      }

      // VULNERABILIDADE: SQL Injection simulada
      if (email.includes("'") || email.includes("--") || senha.includes("'") || senha.includes("--")) {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "⚠️ ALERTA DE SEGURANÇA: Tentativa de SQL Injection detectada!";
        console.log("Tentativa de SQL Injection bloqueada!");
        return;
      }

      // Buscar usuário (VULNERABILIDADE: comparação direta de senha em texto plano)
      const usuario = usuarios.find(u => u.email === email && u.senha === senha);

      if (usuario) {
        // Login bem sucedido
        mensagemDiv.className = "mensagem sucesso";
        mensagemDiv.innerText = "✅ Login realizado com sucesso! Redirecionando...";
        
        // Salvar usuário logado
        localStorage.setItem('usuarioLogado', JSON.stringify(usuario));

        // Redirecionar para dashboard
        setTimeout(() => {
          container.style.display = "none";
          dashboard.classList.add("active");
        }, 1000);
      } else {
        mensagemDiv.className = "mensagem erro";
        mensagemDiv.innerText = "❌ E-mail ou senha incorretos!";
      }
    });

    // ==================== FUNÇÕES DO DASHBOARD ====================
    let locacoes = JSON.parse(localStorage.getItem('locacoes')) || [];

    function locarGame(nomeGame) {
      const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
      
      if (!usuarioLogado) {
        alert("❌ Você precisa estar logado para alugar um game!");
        logout();
        return;
      }

      const novaLocacao = {
        id: Date.now(),
        usuarioId: usuarioLogado.id,
        usuarioEmail: usuarioLogado.email,
        game: nomeGame,
        dataLocacao: new Date().toLocaleString(),
        status: "Ativo"
      };

      locacoes.push(novaLocacao);
      localStorage.setItem('locacoes', JSON.stringify(locacoes));

      alert(`✅ Você alugou o game: ${nomeGame}\n📅 Data: ${novaLocacao.dataLocacao}`);
    }

    function abrirDetalhes(nome, preco, tempo, imagem) {
      document.getElementById("tituloGame").innerText = nome;
      document.getElementById("precoGame").innerText = preco;
      document.getElementById("tempoGame").innerText = tempo;
      document.getElementById("imagemGame").src = imagem;
      document.getElementById("modalDetalhes").style.display = "flex";
    }

    function fecharDetalhes() {
      document.getElementById("modalDetalhes").style.display = "none";
    }

    function alugarGame() {
      const nome = document.getElementById("tituloGame").innerText;
      fecharDetalhes();
      locarGame(nome);
    }

    function abrirLocacoes() {
      dashboard.classList.remove("active");
      minhasLocacoes.classList.add("active");
      carregarLocacoes();
    }

    function carregarLocacoes() {
      const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
      const listaLocacoesDiv = document.getElementById("listaLocacoes");
      
      if (!usuarioLogado) {
        listaLocacoesDiv.innerHTML = "<p style='color:white; text-align:center;'>Faça login para ver suas locações</p>";
        return;
      }

      const minhasLocacoesLista = locacoes.filter(l => l.usuarioId === usuarioLogado.id);
      
      if (minhasLocacoesLista.length === 0) {
        listaLocacoesDiv.innerHTML = "<p style='color:white; text-align:center;'>🎮 Você ainda não alugou nenhum game!</p>";
        return;
      }

      listaLocacoesDiv.innerHTML = "";
      minhasLocacoesLista.forEach(locacao => {
        const card = document.createElement("div");
        card.classList.add("game-card");
        card.innerHTML = `
          <div class="game-info">
            <h2>🎮 ${locacao.game}</h2>
            <p><strong>📅 Data:</strong> ${locacao.dataLocacao}</p>
            <p><strong>📌 Status:</strong> ${locacao.status}</p>
            <p><strong>👤 Cliente:</strong> ${locacao.usuarioEmail}</p>
          </div>
        `;
        listaLocacoesDiv.appendChild(card);
      });
    }

    function voltarDashboard() {
      minhasLocacoes.classList.remove("active");
      dashboard.classList.add("active");
    }

    function logout() {
      localStorage.removeItem('usuarioLogado');
      dashboard.classList.remove("active");
      container.style.display = "block";
      telaLogin.classList.add("active");
      document.getElementById("formLogin").reset();
      limparMensagens();
    }

    // Verificar se já existe usuário logado ao carregar a página
    window.onload = function() {
      const usuarioLogado = localStorage.getItem('usuarioLogado');
      if (usuarioLogado) {
        container.style.display = "none";
        dashboard.classList.add("active");
      }
    };
  </script>
</body>
</html>