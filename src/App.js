import React, { Component } from "react";
import TabelaBody from "./components/TabelaBody";
import TabelaFoot from "./components/TabelaFoot";
import TabelaHead from "./components/TabelaHead";

class App extends Component {
  state = {
    funcionarios: []
  };

  componentDidMount() {
    fetch("/api/funcionarios.json")
      .then(response => response.json())
      .then(funcionarios => this.setState({ funcionarios }))
      .catch(function(error) {
        console.log("Erro na requisição");
      })
      .finally(function() {
        console.log("Sempre executa");
      });
  }

  handleExcluirLinha = cpf => {
    const funcionarios = this.state.funcionarios.filter(f => f.cpf !== cpf);
    this.setState({ funcionarios })
  };

  handleOrdenarCrescente = nome => {
    const funcionarios = this.state.funcionarios.sort((a, b) =>
      a.nome < b.nome ? -1 : 0
    );
    this.setState({ funcionarios });
  };

  handleOrdenarDecrescente = nome => {
    const funcionarios = this.state.funcionarios.sort((a, b) =>
      a.nome < b.nome ? -1 : 0
    );
    funcionarios.reverse();
    this.setState({ funcionarios });
  };

  render() {
    return (
      <table className="funcionarios">
        <TabelaHead
            ordenarCrescente = { this.handleOrdenarCrescente }
            ordenarDecrescente = { this.handleOrdenarDecrescente }/>
        <TabelaBody funcionarios={ this.state.funcionarios } excluirLinha={ this.handleExcluirLinha } />
        <TabelaFoot qtdeFuncionarios = { this.state.funcionarios.length }/>
      </table>
    );
  }
}

export default App;
