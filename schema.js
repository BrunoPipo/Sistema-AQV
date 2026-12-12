const SCHEMA = {
  "categorias": {
    "key": "categoria_id",
    "fields": [
      {
        "name": "categoria_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "categoria_nome",
        "type": "varchar(45)",
        "required": true
      },
      {
        "name": "categoria_ativa",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "categoria_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "clientes": {
    "key": "cliente_id",
    "fields": [
      {
        "name": "cliente_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "cliente_data_cadastro",
        "type": "timestamp",
        "required": false
      },
      {
        "name": "cliente_tipo",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "cliente_nome",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "cliente_sobrenome",
        "type": "varchar(150)",
        "required": false
      },
      {
        "name": "cliente_cpf_cnpj",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "cliente_email",
        "type": "varchar(50)",
        "required": false
      },
      {
        "name": "cliente_celular",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "cliente_telefone",
        "type": "varchar(15)",
        "required": false
      },
      {
        "name": "cliente_cep",
        "type": "varchar(10)",
        "required": false
      },
      {
        "name": "cliente_endereco",
        "type": "varchar(155)",
        "required": false
      },
      {
        "name": "cliente_numero_endereco",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "cliente_bairro",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "cliente_complemento",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "cliente_cidade",
        "type": "varchar(105)",
        "required": false
      },
      {
        "name": "cliente_estado",
        "type": "varchar(2)",
        "required": false
      },
      {
        "name": "cliente_ativo",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "cliente_sexo",
        "type": "tinyint(4)",
        "required": false
      },
      {
        "name": "cliente_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "cliente_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "coberturas": {
    "key": "cobertura_id",
    "fields": [
      {
        "name": "cobertura_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "cobertura_nome",
        "type": "varchar(100)",
        "required": true
      },
      {
        "name": "cobertura_ativa",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "cobertura_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "contas_receber": {
    "key": "conta_receber_id",
    "fields": [
      {
        "name": "conta_receber_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_receber_cliente_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_receber_data_emissao",
        "type": "datetime",
        "required": false
      },
      {
        "name": "conta_receber_data_vencimento",
        "type": "date",
        "required": false
      },
      {
        "name": "conta_receber_data_pagamento",
        "type": "datetime",
        "required": false
      },
      {
        "name": "conta_receber_valor",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "conta_receber_status",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "conta_receber_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "conta_receber_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "contas_receber_os": {
    "key": "conta_receber_id",
    "fields": [
      {
        "name": "conta_receber_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_receber_cliente_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_receber_data_emissao",
        "type": "datetime",
        "required": false
      },
      {
        "name": "conta_receber_data_vencimento",
        "type": "date",
        "required": false
      },
      {
        "name": "conta_receber_data_pagamento",
        "type": "datetime",
        "required": false
      },
      {
        "name": "conta_receber_valor",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "conta_receber_status",
        "type": "tinyint(4)",
        "required": true
      },
      {
        "name": "conta_receber_obs",
        "type": "tinytext",
        "required": true
      },
      {
        "name": "conta_receber_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "cores": {
    "key": "cor_id",
    "fields": [
      {
        "name": "cor_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "cor_nome",
        "type": "varchar(50)",
        "required": true
      },
      {
        "name": "cor_ativa",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "cor_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "despesas": {
    "key": "conta_pagar_id",
    "fields": [
      {
        "name": "conta_pagar_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_pagar_fornecedor_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "conta_pagar_cliente_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "conta_pagar_data_vencimento",
        "type": "date",
        "required": false
      },
      {
        "name": "conta_pagar_data_pagamento",
        "type": "date",
        "required": false
      },
      {
        "name": "conta_pagar_valor",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "conta_pagar_status",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "conta_pagar_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "conta_pagar_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "formas_pagamentos": {
    "key": "forma_pagamento_id",
    "fields": [
      {
        "name": "forma_pagamento_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "forma_pagamento_nome",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "forma_pagamento_aceita_parc",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "forma_pagamento_ativa",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "forma_pagamento_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "fornecedores": {
    "key": "fornecedor_id",
    "fields": [
      {
        "name": "fornecedor_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "fornecedor_data_cadastro",
        "type": "timestamp",
        "required": false
      },
      {
        "name": "fornecedor_razao",
        "type": "varchar(200)",
        "required": false
      },
      {
        "name": "fornecedor_nome_fantasia",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "fornecedor_cnpj",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "fornecedor_ie",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "fornecedor_telefone",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "fornecedor_celular",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "fornecedor_email",
        "type": "varchar(100)",
        "required": false
      },
      {
        "name": "fornecedor_contato",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "fornecedor_cep",
        "type": "varchar(10)",
        "required": false
      },
      {
        "name": "fornecedor_endereco",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "fornecedor_numero_endereco",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "fornecedor_bairro",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "fornecedor_complemento",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "fornecedor_cidade",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "fornecedor_estado",
        "type": "varchar(2)",
        "required": false
      },
      {
        "name": "fornecedor_ponto",
        "type": "varchar(250)",
        "required": true
      },
      {
        "name": "fornecedor_ativo",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "fornecedor_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "fornecedor_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "groups": {
    "key": "id",
    "fields": [
      {
        "name": "id",
        "type": "mediumint(8)",
        "required": true
      },
      {
        "name": "name",
        "type": "varchar(20)",
        "required": true
      },
      {
        "name": "description",
        "type": "varchar(100)",
        "required": true
      }
    ]
  },
  "login_attempts": {
    "key": "id",
    "fields": [
      {
        "name": "id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "ip_address",
        "type": "varchar(45)",
        "required": true
      },
      {
        "name": "login",
        "type": "varchar(100)",
        "required": true
      },
      {
        "name": "time",
        "type": "int(11)",
        "required": false
      }
    ]
  },
  "materias": {
    "key": "material_id",
    "fields": [
      {
        "name": "material_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "material_nome",
        "type": "varchar(100)",
        "required": true
      },
      {
        "name": "material_ativo",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "material_data_ateracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "ordem_tem_servicos": {
    "key": "ordem_ts_id",
    "fields": [
      {
        "name": "ordem_ts_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "ordem_ts_id_servico",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_ts_id_ordem_servico",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_ts_quantidade",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_ts_valor_unitario",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "ordem_ts_valor_desconto",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "ordem_ts_valor_total",
        "type": "varchar(45)",
        "required": false
      }
    ]
  },
  "ordens_servicos": {
    "key": "ordem_servico_id",
    "fields": [
      {
        "name": "ordem_servico_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "ordem_servico_forma_pagamento_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_servico_cliente_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_servico_data_emissao",
        "type": "datetime",
        "required": false
      },
      {
        "name": "ordem_servico_data_conclusao",
        "type": "datetime",
        "required": false
      },
      {
        "name": "ordem_servico_valor_desconto",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "ordem_servico_valor_entrada",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "ordem_servico_valor_total",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "ordem_servico_status_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "ordem_servico_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "ordem_servico_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "pedidos": {
    "key": "pedido_id",
    "fields": [
      {
        "name": "pedido_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "codigo_pedido",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "pedido_cliente_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "pedido_forma_pagamento_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "pedido_data_emissao",
        "type": "datetime",
        "required": false
      },
      {
        "name": "pedido_data_entrega",
        "type": "date",
        "required": false
      },
      {
        "name": "pedido_valor_desconto",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "pedido_valor_frete",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "pedido_valor_entrada",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "pedido_valor_total",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "pedido_status_id",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "link_fornecedor",
        "type": "varchar(150)",
        "required": false
      },
      {
        "name": "link_rastreamento",
        "type": "varchar(250)",
        "required": false
      },
      {
        "name": "pedido_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "pedido_produtos": {
    "key": "id_pedido_produtos",
    "fields": [
      {
        "name": "id_pedido_produtos",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "pedido_produto_id_pedido",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "pedido_produto_id_produto",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "pedido_produto_quantidade",
        "type": "varchar(15)",
        "required": false
      },
      {
        "name": "pedido_produto_valor_unitario",
        "type": "varchar(20)",
        "required": false
      },
      {
        "name": "pedido_produto_desconto",
        "type": "varchar(10)",
        "required": false
      },
      {
        "name": "pedido_produto_valor_total",
        "type": "varchar(20)",
        "required": false
      }
    ]
  },
  "produtos": {
    "key": "produto_id",
    "fields": [
      {
        "name": "produto_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_codigo",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "produto_data_cadastro",
        "type": "datetime",
        "required": false
      },
      {
        "name": "produto_categoria_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_fornecedor_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_tamanho_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_material_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_cor_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_cobertura_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_quantidade_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "produto_descricao",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "produto_preco_custo",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "produto_preco_venda",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "produto_ativo",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "produto_obs",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "produto_data_alteracao",
        "type": "timestamp",
        "required": true
      }
    ]
  },
  "quantidades": {
    "key": "quantidade_id",
    "fields": [
      {
        "name": "quantidade_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "quantidade_produto",
        "type": "varchar(80)",
        "required": true
      },
      {
        "name": "quantidade_ativa",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "quantidade_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "servicos": {
    "key": "servico_id",
    "fields": [
      {
        "name": "servico_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "servico_nome",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "servico_preco",
        "type": "varchar(15)",
        "required": false
      },
      {
        "name": "servico_descricao",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "servico_ativo",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "servico_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "sistema": {
    "key": "sistema_id",
    "fields": [
      {
        "name": "sistema_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "sistema_razao_social",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "sistema_nome_fantasia",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "sistema_tipo",
        "type": "tinyint(4)",
        "required": true
      },
      {
        "name": "sistema_cnpj_cpf",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "sistema_ie",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "sistema_telefone_movel",
        "type": "varchar(25)",
        "required": true
      },
      {
        "name": "sistema_email",
        "type": "varchar(100)",
        "required": false
      },
      {
        "name": "sistema_site_url",
        "type": "varchar(100)",
        "required": false
      },
      {
        "name": "sistema_cep",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "sistema_endereco",
        "type": "varchar(145)",
        "required": false
      },
      {
        "name": "sistema_numero",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "sistema_cidade",
        "type": "varchar(45)",
        "required": false
      },
      {
        "name": "sistema_estado",
        "type": "varchar(2)",
        "required": false
      },
      {
        "name": "sistema_txt_ordem_servico",
        "type": "tinytext",
        "required": false
      },
      {
        "name": "sistema_logo",
        "type": "varchar(250)",
        "required": true
      },
      {
        "name": "cor_sistema",
        "type": "tinyint(4)",
        "required": true
      },
      {
        "name": "sistema_data_alteracao",
        "type": "timestamp",
        "required": false
      }
    ]
  },
  "status_os": {
    "key": "status_id",
    "fields": [
      {
        "name": "status_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "status_nome",
        "type": "varchar(100)",
        "required": true
      },
      {
        "name": "status_ativo",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "status_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "status_pedidos": {
    "key": "status_id",
    "fields": [
      {
        "name": "status_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "status_nome",
        "type": "varchar(25)",
        "required": false
      },
      {
        "name": "status_ativo",
        "type": "tinyint(4)",
        "required": false
      },
      {
        "name": "status_data_alteracao",
        "type": "datetime",
        "required": false
      }
    ]
  },
  "tamanhos": {
    "key": "tamanho_id",
    "fields": [
      {
        "name": "tamanho_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "tamanho_produto",
        "type": "varchar(50)",
        "required": true
      },
      {
        "name": "tamanho_ativo",
        "type": "tinyint(11)",
        "required": true
      },
      {
        "name": "tamanho_data_alteracao",
        "type": "datetime",
        "required": true
      }
    ]
  },
  "users": {
    "key": "id",
    "fields": [
      {
        "name": "id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "ip_address",
        "type": "varchar(45)",
        "required": true
      },
      {
        "name": "username",
        "type": "varchar(100)",
        "required": false
      },
      {
        "name": "password",
        "type": "varchar(255)",
        "required": true
      },
      {
        "name": "email",
        "type": "varchar(254)",
        "required": true
      },
      {
        "name": "activation_selector",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "activation_code",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "forgotten_password_selector",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "forgotten_password_code",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "forgotten_password_time",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "remember_selector",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "remember_code",
        "type": "varchar(255)",
        "required": false
      },
      {
        "name": "created_on",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "last_login",
        "type": "int(11)",
        "required": false
      },
      {
        "name": "user_tipo",
        "type": "tinyint(4)",
        "required": true
      },
      {
        "name": "active",
        "type": "tinyint(1)",
        "required": false
      },
      {
        "name": "first_name",
        "type": "varchar(50)",
        "required": false
      },
      {
        "name": "last_name",
        "type": "varchar(50)",
        "required": false
      },
      {
        "name": "cpf_cnpj",
        "type": "varchar(25)",
        "required": true
      },
      {
        "name": "company",
        "type": "varchar(100)",
        "required": false
      },
      {
        "name": "phone",
        "type": "varchar(20)",
        "required": false
      }
    ]
  },
  "users_groups": {
    "key": "id",
    "fields": [
      {
        "name": "id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "user_id",
        "type": "int(11)",
        "required": true
      },
      {
        "name": "group_id",
        "type": "mediumint(8)",
        "required": true
      }
    ]
  }
};
const SEED = {
  "categorias": [
    {
      "categoria_id": 1,
      "categoria_nome": "Cartões de Visitas",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-07 03:08:58"
    },
    {
      "categoria_id": 2,
      "categoria_nome": "Tags Personalizadas",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-07 03:10:04"
    },
    {
      "categoria_id": 4,
      "categoria_nome": "Adesivos",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-07 14:39:16"
    },
    {
      "categoria_id": 5,
      "categoria_nome": "Panfletos",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-12-22 03:21:37"
    },
    {
      "categoria_id": 6,
      "categoria_nome": "Bijuterias",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-26 13:07:46"
    },
    {
      "categoria_id": 7,
      "categoria_nome": "Cartões de Agradecimento",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-26 13:30:09"
    },
    {
      "categoria_id": 9,
      "categoria_nome": "Cartão de Fidelidade",
      "categoria_ativa": 1,
      "categoria_data_alteracao": "2020-10-29 16:20:09"
    }
  ],
  "clientes": [],
  "coberturas": [
    {
      "cobertura_id": 1,
      "cobertura_nome": "UV Total Frente",
      "cobertura_ativa": 1,
      "cobertura_data_alteracao": "2020-10-07 16:56:41"
    },
    {
      "cobertura_id": 2,
      "cobertura_nome": "Laminação Fosca + UV Localizado",
      "cobertura_ativa": 1,
      "cobertura_data_alteracao": "2020-10-07 16:58:16"
    },
    {
      "cobertura_id": 3,
      "cobertura_nome": "Sem Verniz",
      "cobertura_ativa": 1,
      "cobertura_data_alteracao": "2020-10-26 11:01:53"
    }
  ],
  "contas_receber": [],
  "contas_receber_os": [],
  "cores": [
    {
      "cor_id": 1,
      "cor_nome": "4x0",
      "cor_ativa": 1,
      "cor_data_alteracao": "2020-12-22 00:47:02"
    },
    {
      "cor_id": 3,
      "cor_nome": "4x4",
      "cor_ativa": 1,
      "cor_data_alteracao": "2020-10-07 16:13:35"
    },
    {
      "cor_id": 4,
      "cor_nome": "4x1",
      "cor_ativa": 1,
      "cor_data_alteracao": "2020-10-07 16:14:50"
    }
  ],
  "despesas": [],
  "formas_pagamentos": [
    {
      "forma_pagamento_id": 1,
      "forma_pagamento_nome": "Cartão de crédito",
      "forma_pagamento_aceita_parc": 1,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-12-22 03:09:59"
    },
    {
      "forma_pagamento_id": 3,
      "forma_pagamento_nome": "Boleto bancário",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-10-26 00:45:14"
    },
    {
      "forma_pagamento_id": 4,
      "forma_pagamento_nome": "Nubank",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-10-08 00:48:20"
    },
    {
      "forma_pagamento_id": 5,
      "forma_pagamento_nome": "Mercado Pago",
      "forma_pagamento_aceita_parc": 1,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-10-08 00:49:09"
    },
    {
      "forma_pagamento_id": 6,
      "forma_pagamento_nome": "Transferência Bancaria ",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-10-26 00:45:01"
    },
    {
      "forma_pagamento_id": 7,
      "forma_pagamento_nome": "PicPay",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-10-26 15:27:14"
    },
    {
      "forma_pagamento_id": 8,
      "forma_pagamento_nome": "Banco Inter",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-11-19 01:17:19"
    },
    {
      "forma_pagamento_id": 9,
      "forma_pagamento_nome": "Dinheiro",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-11-08 04:37:41"
    },
    {
      "forma_pagamento_id": 10,
      "forma_pagamento_nome": "Depósito",
      "forma_pagamento_aceita_parc": 0,
      "forma_pagamento_ativa": 1,
      "forma_pagamento_data_alteracao": "2020-11-14 13:35:59"
    }
  ],
  "fornecedores": [],
  "groups": [
    {
      "id": 1,
      "name": "admin",
      "description": "Administrador"
    },
    {
      "id": 2,
      "name": "funcionario",
      "description": "Funcionário"
    }
  ],
  "login_attempts": [],
  "materias": [
    {
      "material_id": 1,
      "material_nome": "Papel Couchê 300G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-10-07 15:58:01"
    },
    {
      "material_id": 2,
      "material_nome": "Papel Couchê 250G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-12-22 00:43:48"
    },
    {
      "material_id": 3,
      "material_nome": "Papel Supremo 300G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-10-07 16:00:22"
    },
    {
      "material_id": 4,
      "material_nome": "Adesivo Papel Couchê 90G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-10-26 11:01:03"
    },
    {
      "material_id": 5,
      "material_nome": "Papel Supremo 300G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-10-29 13:17:18"
    },
    {
      "material_id": 6,
      "material_nome": "Papel Couchê 90G",
      "material_ativo": 1,
      "material_data_ateracao": "2020-10-29 20:25:13"
    }
  ],
  "ordem_tem_servicos": [],
  "ordens_servicos": [],
  "pedidos": [],
  "pedido_produtos": [],
  "produtos": [],
  "quantidades": [
    {
      "quantidade_id": 3,
      "quantidade_produto": "250",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-07 15:39:20"
    },
    {
      "quantidade_id": 4,
      "quantidade_produto": "1000",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-12-22 00:41:18"
    },
    {
      "quantidade_id": 5,
      "quantidade_produto": "500",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-07 15:44:28"
    },
    {
      "quantidade_id": 6,
      "quantidade_produto": "200",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-26 01:29:14"
    },
    {
      "quantidade_id": 7,
      "quantidade_produto": "2000",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-26 01:23:57"
    },
    {
      "quantidade_id": 10,
      "quantidade_produto": "100",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-26 01:20:14"
    },
    {
      "quantidade_id": 11,
      "quantidade_produto": "50",
      "quantidade_ativa": 1,
      "quantidade_data_alteracao": "2020-10-29 20:13:51"
    }
  ],
  "servicos": [
    {
      "servico_id": 9,
      "servico_nome": "Logotipo",
      "servico_preco": "100,00",
      "servico_descricao": "",
      "servico_ativo": 1,
      "servico_data_alteracao": "2021-01-09 14:53:16"
    }
  ],
  "sistema": [
    {
      "sistema_id": 1,
      "sistema_nome_fantasia": "Sistema AQV",
      "sistema_razao_social": "Sistema AQV",
      "cor_sistema": 0
    }
  ],
  "status_os": [
    {
      "status_id": 1,
      "status_nome": "Em Aberta",
      "status_ativo": 1,
      "status_data_alteracao": "2020-12-22 00:50:37"
    },
    {
      "status_id": 2,
      "status_nome": "Finalizada",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-14 23:04:08"
    },
    {
      "status_id": 3,
      "status_nome": "Cancelada",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-14 23:28:38"
    },
    {
      "status_id": 4,
      "status_nome": "Orçamento",
      "status_ativo": 1,
      "status_data_alteracao": "2020-12-23 22:38:15"
    }
  ],
  "status_pedidos": [
    {
      "status_id": 1,
      "status_nome": "Produção",
      "status_ativo": 1,
      "status_data_alteracao": "2020-12-22 00:53:14"
    },
    {
      "status_id": 2,
      "status_nome": "Transporte",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-15 18:57:05"
    },
    {
      "status_id": 3,
      "status_nome": "Produto Entregue",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-15 18:57:33"
    },
    {
      "status_id": 4,
      "status_nome": "Cancelado",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-17 23:24:42"
    },
    {
      "status_id": 5,
      "status_nome": "Aguardando Pagamento",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-17 23:25:27"
    },
    {
      "status_id": 6,
      "status_nome": "Em Aberto",
      "status_ativo": 1,
      "status_data_alteracao": "2020-10-18 00:27:36"
    },
    {
      "status_id": 7,
      "status_nome": "Aprovado",
      "status_ativo": 1,
      "status_data_alteracao": "2020-11-28 23:50:34"
    },
    {
      "status_id": 8,
      "status_nome": "Orçamento",
      "status_ativo": 1,
      "status_data_alteracao": "2020-12-23 22:36:37"
    }
  ],
  "tamanhos": [
    {
      "tamanho_id": 1,
      "tamanho_produto": "9 X 5 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-27 16:05:03"
    },
    {
      "tamanho_id": 3,
      "tamanho_produto": "4,25 X 4,8 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-07 14:52:03"
    },
    {
      "tamanho_id": 4,
      "tamanho_produto": "7 X 7 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-16 01:14:20"
    },
    {
      "tamanho_id": 6,
      "tamanho_produto": "8,8 X 4,8 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-26 01:19:50"
    },
    {
      "tamanho_id": 7,
      "tamanho_produto": "13 X 4,8 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-26 10:12:46"
    },
    {
      "tamanho_id": 8,
      "tamanho_produto": "8,8 X 9,94 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-26 10:28:57"
    },
    {
      "tamanho_id": 9,
      "tamanho_produto": "3 X 3 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-26 10:59:32"
    },
    {
      "tamanho_id": 10,
      "tamanho_produto": "4 X 5 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-29 18:42:49"
    },
    {
      "tamanho_id": 11,
      "tamanho_produto": "5 X 5 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-10-29 20:06:00"
    },
    {
      "tamanho_id": 12,
      "tamanho_produto": "10 X 10 CM",
      "tamanho_ativo": 1,
      "tamanho_data_alteracao": "2020-12-22 00:38:25"
    }
  ],
  "users": [],
  "users_groups": []
};
