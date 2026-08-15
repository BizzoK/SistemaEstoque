from flask import Flask, jsonify, request, render_template
import sqlite3

app = Flask(__name__)

@app.route('/')
def pagina_inicial():
    return render_template('index.html')

def conectar_banco():
    conn = sqlite3.connect('estoque.db')
    
    # Faz o SQLite retornar as linhas como dicionários (chave: valor)
    conn.row_factory = sqlite3.Row
    
    return conn # Retorna a conexão pronta e configurada


@app.route('/api/produtos', methods=['GET'])
def obter_produtos():
    # Acesse a função conectar_banco(), pegue o que ela me retornar (o return conn) 
        # e guarde em uma variável aqui na minha rota (que eu também decidi chamar de conn para facilitar)".
    conn = conectar_banco()
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM produtos")
    
    linhas = cursor.fetchall()
    produtos = [dict(linha) for linha in linhas] # Converte cada linha encontrada no banco para um dicionário
    
    conn.close()
    
    return jsonify(produtos), 200


@app.route('/api/produtos', methods=['POST'])
def adicionar_produto():
    try:
        dados = request.get_json()

        if not dados or 'nome' not in dados or 'qtd' not in dados or 'preco' not in dados:
            return jsonify({'erro': "Dados incompletos! Envie nome, quantidade e preco."}), 400 # Código 400 = Bad Request
        if not isinstance(dados['qtd'], int) or not isinstance(dados['preco'], (int, float)):
            return jsonify({'erro': "Tipos inválidos! Quantidade deve ser um número (int) e o preço (int/float)"}), 400
        if dados['qtd'] < 0 or dados['preco'] < 0:
            return jsonify({'erro': "Valores inválidos! Quantidade e preço não podem ser negativos."}), 400

        conn = conectar_banco()
        cursor = conn.cursor()

        query = "INSERT INTO produtos (nome, qtd, preco) VALUES (?, ?, ?)"
        valores = (dados['nome'], dados['qtd'], dados['preco'])

        cursor.execute(query, valores)
        conn.commit() 
        novo_id = cursor.lastrowid # Pega o ID que o banco gerou automaticamente
        conn.close()

        return jsonify({
            "mensagem": "Produto adicionado com sucesso!",
            "id": novo_id
        }), 201

    except sqlite3.Error as e:
        return jsonify({"erro": f"Erro no Banco de Dados: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"erro": f"Erro inesperado: {str(e)}"}), 500


@app.route('/api/produtos/<int:id>', methods=['DELETE'])
def deletar_produto(id):
    conn = conectar_banco()
    cursor = conn.cursor()
    
    # Verifica se o produto existe antes de tentar deletar
    cursor.execute("SELECT * FROM produtos WHERE id = ?", (id,))
    produto = cursor.fetchone()
    
    if not produto:
        conn.close()
        return jsonify({"erro": "Produto não encontrado!"}), 404 # 404 = Not Found
        
    # Se existe, executa o DELETE no banco
    cursor.execute("DELETE FROM produtos WHERE id = ?", (id,))
    conn.commit() # Confirma a exclusão no arquivo fisicamente
    conn.close()
    
    return jsonify({"mensagem": f"Produto ID {id} removido com sucesso!"}), 200


@app.route('/api/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    try:
        dados = request.get_json()
        
        if not dados or 'nome' not in dados or 'qtd' not in dados or 'preco' not in dados:
            return jsonify({'erro': "Dados incompletos! Envie nome, quantidade e preco."}), 400
        if not isinstance(dados['qtd'], int) or not isinstance(dados['preco'], (int, float)):
            return jsonify({'erro': "Tipos inválidos! Quantidade deve ser um número (int) e o preço (int/float)"}), 400
        if dados['qtd'] < 0 or dados['preco'] < 0:
            return jsonify({'erro': "Valores inválidos! Quantidade e preço não podem ser negativos."}), 400

        conn = conectar_banco()
        cursor = conn.cursor()
        
        # Verifica se o produto existe
        cursor.execute("SELECT * FROM produtos WHERE id = ?", (id,))
        produto = cursor.fetchone()
        
        if not produto:
            conn.close()
            return jsonify({"erro": "Produto não encontrado!"}), 404
        
        query = "UPDATE produtos SET nome = ?, qtd = ?, preco = ? WHERE id = ?"
        valores = (dados['nome'], dados['qtd'], dados['preco'], id)
        
        cursor.execute(query, valores)
        conn.commit()
        conn.close()
        
        return jsonify({
            "mensagem": f"Produto atualizado com sucesso!",
            "produto_atualizado": {
                "id": id,
                "nome": dados['nome'],
                "qtd": dados['qtd'],
                "preco": dados['preco']
            }
        }), 200

    except sqlite3.Error as e:
        return jsonify({"erro": f"Erro no Banco de Dados: {str(e)}"}), 500
    except Exception as e:
        return jsonify({"erro": f"Erro inesperado: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)