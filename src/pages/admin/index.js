import AdminUser from "@/components/admin/AdminUser";
import AdminLayout from "../../components/admin/AdminLayout";
import CrudClientes from "../../components/admin/CrudClientes";
import CrudEventos from "../../components/admin/CrudEventos";
import CrudSetores from "../../components/admin/CrudSetores";
import CrudIngressos from "../components/admin/CrudIngressos";
import GraficoIngresso from "../../components/admin/GraficoIngresso";


export default function admin() {
  return (
    <AdminLayout>
      <AdminUser/>
      <CrudClientes/>
      <CrudEventos/>
      <CrudSetores/>
      <CrudIngressos/>
      <GraficoIngresso/>
    </AdminLayout>
  );
}
