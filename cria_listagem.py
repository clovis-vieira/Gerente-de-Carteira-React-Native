import glob
import os
from datetime import datetime 

lista_raiz = ['App.json', 'index.ts', 'eslint.config.js', 'package.json']
lista_dirs = ['src', 'src/app', 'src/components', 'src/db', 'src/engine', 
              'src/components/Botao', 'src/components/Card']

arquivo_saida = f"{str(datetime.now()).replace(":", "_")}_fontes.txt"

with open(arquivo_saida, "w+", encoding="utf-8") as f:
    for arquivo in lista_raiz:
        with open(arquivo, "r") as g:
            f.write("\n**************************************************************************\n")
            f.write(f"\n./{arquivo}\n")
            f.write("\n**************************************************************************\n")
            f.write(g.read())
            
    for diretorio in lista_dirs:
        lista_arquivos = glob.glob("*.*", root_dir=diretorio)
        print(lista_arquivos)
        for arq in lista_arquivos:
            with open(os.path.join(diretorio, arq), "r", encoding="utf-8") as g:
                f.write("\n**************************************************************************\n")
                f.write(f"\n./{diretorio + "/" + arq}\n")
                f.write("\n**************************************************************************\n")
                f.write(g.read())
                
