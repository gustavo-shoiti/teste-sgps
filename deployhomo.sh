#!/bin/bash

# Definir variáveis
CAMINHO_DIST="dist/"
NOME_DIST="SGPSWeb-Angular"
SERVIDOR_USUARIO="web"
SERVIDOR_IP="192.168.1.250"
CAMINHO_DESTINO_SERVIDOR="/var/www/html/"
NODE=$(node -v | cut -d'v' -f2 | cut -d'.' -f1);
SENHA_SERVIDOR="Web@Erp"

echo ">>>>> Limpando arquivos do diretorio dist"
cd "$CAMINHO_DIST"
rm -rf *
cd ..

if [ "$NODE" == "18" ]; then
    echo ">>>>> Iniciando Build"
    npm i
    npm run build:homologation 

    cd "$CAMINHO_DIST"
    
    echo ">>>>> Renomeando arquivo para SGPSWeb-Angular"
    mv sgps "$NOME_DIST"

    echo ">>>>> Compactando SGPSweb-Angular"
    tar -czvf "$NOME_DIST.tar.gz" "$NOME_DIST"

    echo ">>>>> Enviando para servidor"
    sshpass -p "$SENHA_SERVIDOR" scp "$NOME_DIST.tar.gz" "$SERVIDOR_USUARIO@$SERVIDOR_IP:~/"


    echo ">>>>> Descompactando SGPSWeb-Angular no servidor"
    sshpass -p "$SENHA_SERVIDOR" ssh "$SERVIDOR_USUARIO@$SERVIDOR_IP" << EOF
        tar -xzvf "$NOME_DIST.tar.gz" -C "$CAMINHO_DESTINO_SERVIDOR"
        rm "$NOME_DIST.tar.gz"
EOF
    echo ">>>>> Deploy concluído com sucesso!"
    
    echo ">>>>> Arquivo compactado removido do servidor"
    echo ">>>>> Limpando diretorio dist"
    rm -rf *
    
    cd ../
else
    echo "Node não está na versão 18 (nvm use 18)"
fi

