#!/bin/bash

set -euo pipefail

# Definir variáveis
CAMINHO_DIST="dist/"
NOME_DIST="SGPSWeb-Angular"
SERVIDOR_USUARIO="web2"
SERVIDOR_IP="192.168.1.252"
CAMINHO_DESTINO_SERVIDOR="/var/www/sgpsweb/www"
NODE=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)

# Função para exibir erro e sair
erro() {
  echo "[ERRO] $1" >&2
  exit 1
}

# Checar dependências
for cmd in node npm scp ssh tar; do
  command -v $cmd >/dev/null 2>&1 || erro "Dependência '$cmd' não encontrada. Instale antes de continuar."
done

# Solicitar confirmação do usuário
read -p "ATENÇÃO: Você está prestes a atualizar o ambiente de PRODUÇÃO! Deseja continuar? (s/N): " CONFIRMA
CONFIRMA=${CONFIRMA,,} # lowercase
if [[ "$CONFIRMA" != "s" && "$CONFIRMA" != "sim" ]]; then
  erro "Deploy abortado pelo usuário."
fi

# Solicitar senha do servidor
read -s -p "Digite a senha do usuário '$SERVIDOR_USUARIO' para o deploy no servidor $SERVIDOR_IP: " SENHA_SERVIDOR
echo
if [ -z "$SENHA_SERVIDOR" ]; then
  erro "Senha não informada."
fi

# Checar diretório dist
if [ ! -d "$CAMINHO_DIST" ]; then
  erro "Diretório '$CAMINHO_DIST' não existe."
fi

cd "$CAMINHO_DIST"
echo ">>>>> Limpando arquivos do diretorio dist"
rm -rf -- * || erro "Falha ao limpar '$CAMINHO_DIST'"
cd - >/dev/null

if [ "$NODE" == "18" ]; then
    echo ">>>>> Iniciando Build"
    npm i || erro "Falha ao instalar dependências."
    npm run build:prod || erro "Falha no build."

    if [ ! -d "$CAMINHO_DIST/sgps" ]; then
      erro "Diretório '$CAMINHO_DIST/sgps' não encontrado após build."
    fi

    cd "$CAMINHO_DIST"
    echo ">>>>> Renomeando arquivo para SGPSWeb-Angular"
    mv sgps "$NOME_DIST" || erro "Falha ao renomear sgps para $NOME_DIST."

    echo ">>>>> Compactando SGPSweb-Angular"
    tar -czvf "$NOME_DIST.tar.gz" "$NOME_DIST" || erro "Falha ao compactar."

    if [ ! -f "$NOME_DIST.tar.gz" ]; then
      erro "Arquivo '$NOME_DIST.tar.gz' não encontrado."
    fi

    echo ">>>>> Enviando para servidor"
    sshpass -p "$SENHA_SERVIDOR" scp "$NOME_DIST.tar.gz" "$SERVIDOR_USUARIO@$SERVIDOR_IP:~/" || erro "Falha ao enviar arquivo para o servidor."

    echo ">>>>> Descompactando SGPSWeb-Angular no servidor"
    sshpass -p "$SENHA_SERVIDOR" ssh "$SERVIDOR_USUARIO@$SERVIDOR_IP" "tar -xzvf '$NOME_DIST.tar.gz' -C '$CAMINHO_DESTINO_SERVIDOR' && rm '$NOME_DIST.tar.gz'" || erro "Falha ao descompactar no servidor."

    echo ">>>>> Deploy concluído com sucesso!"

    echo ">>>>> Limpando diretorio dist"
    rm -rf -- * || erro "Falha ao limpar '$CAMINHO_DIST' após deploy."
    cd - >/dev/null
else
    erro "Node não está na versão 18 (nvm use 18)"
fi

