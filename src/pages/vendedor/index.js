import CrudIngressos from "../../components/admin/CrudIngressos";
import HomeMenuVendas from "../../components/vendedor/HomeMenuVendas"

export default function Vendas(){
    return(
    <HomeMenuVendas>
        <CrudIngressos/>
    </HomeMenuVendas>
    
    );
}