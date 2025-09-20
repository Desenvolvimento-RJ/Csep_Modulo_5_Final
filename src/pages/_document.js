Document
import CrudIngressos from "@/components/admin/CrudIngressos";
import AdminLayout from "../components/admin/AdminLayout";
import AdminUser from "../components/admin/AdminUser";
import CrudClientes from "../components/admin/CrudClientes";
import CrudEventos from "../components/admin/CrudEventos";
import CrudSetores from "../components/admin/CrudSetores";
import Login from "../components/login/Login";
import GraficoIngresso from "@/components/admin/GraficoIngresso";

export default function Document() {
  return (
    
      <AdminLayout>
        <Login/>
        <AdminUser/>
        <CrudClientes/>
        <CrudEventos/>
        <CrudSetores/>
        <CrudIngressos/>
        <GraficoIngresso/>
      </AdminLayout>
    
  );
}
