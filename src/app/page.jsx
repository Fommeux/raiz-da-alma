import Abertura from "@/components/inicio/Abertura";
import Faixa from "@/components/inicio/Faixa";
import MaisAmadas from "@/components/inicio/MaisAmadas";
import Colecoes from "@/components/inicio/Colecoes";
import FeitoAMao from "@/components/inicio/FeitoAMao";
import Depoimentos from "@/components/inicio/Depoimentos";
import ChamadaInstagram from "@/components/inicio/ChamadaInstagram";
import { destaques } from "@/lib/loja";

export default function Inicio() {
  return (
    <>
      <Abertura />
      <Faixa />
      <MaisAmadas produtos={destaques()} />
      <Colecoes />
      <FeitoAMao />
      <Depoimentos />
      <ChamadaInstagram />
    </>
  );
}
