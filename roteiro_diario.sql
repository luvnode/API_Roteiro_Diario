DROP DATABASE IF EXISTS dbRoteiroDiario;

CREATE DATABASE dbRoteiroDiario;

USE dbRoteiroDiario;

CREATE TABLE Registros(
    ID INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    Atividade VARCHAR(100) NOT NULL,
    Status_atv VARCHAR(50)
);

CREATE TABLE Instrutores(
    ID INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(100) NOT NULL,
    Especialidade VARCHAR(100) NOT NULL,
    Telefone VARCHAR(20) NOT NULL
);

INSERT INTO Registros(Atividade, Status_atv)
VALUES
('Resenha', 'Confirmada'),
('Aura', 'Confirmada'),
('Larp', 'Desligar');

INSERT INTO Instrutores(Nome, Especialidade, Telefone)
VALUES
('Squishy', 'Valorant', '11 95819-5659'),
('Aspas', 'Valorant', '11 94533-3442'),
('Cortezia', 'Valorant', '11 98432-7343');

SHOW TABLES;

DESC Registros;
DESC Instrutores;

SELECT * FROM Instrutores;
SELECT * FROM Registros;

SELECT * FROM Instrutores WHERE Nome LIKE '%a%';
SELECT * FROM Instrutores WHERE Especialidade LIKE '%a%';
SELECT * FROM Instrutores WHERE Telefone LIKE '%a%';

SELECT * FROM Registros WHERE Atividade LIKE '%a%';

SELECT * FROM Instrutores WHERE ID = 1;
SELECT * FROM Registros WHERE ID = 1;
