<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Gerador de Currículo</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <link rel="stylesheet" href="css/style.css">
</head>
<body class="container py-4">

    <h1 class="text-center mb-4">Gerador de Currículo</h1>

    <form action="gerar.php" method="POST">

        <h3>Dados Pessoais</h3>
        <label>Nome:</label>
        <input class="form-control" type="text" name="nome" required>

        <label>Data de Nascimento:</label>
        <input class="form-control" type="date" id="nasc" name="nasc" required>

        <label>Idade:</label>
        <input class="form-control" type="text" id="idade" name="idade" readonly>

        <label>Email:</label>
        <input class="form-control" type="email" name="email" required>

        <label>Telefone:</label>
        <input class="form-control" type="text" name="telefone" required>

        <hr>

        <h3>Experiências Profissionais</h3>
        <div id="experiencias"></div>

        <button type="button" id="addExp" class="btn btn-primary mt-2">+ Adicionar Experiência</button>

        <hr>

        <button type="submit" class="btn btn-success">Gerar Currículo</button>
    </form>

    <script src="js/script.js"></script>
</body>
</html>
