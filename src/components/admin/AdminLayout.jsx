import Link from 'next/link';


export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-green-700 text-white p-4">
        <img src='public/img02.png' width={200} height={200}></img>
        <h2 className="text-3xl text-black font-bold mb-6"> Senac Music Hall</h2>
        <nav>
          <ul className="list-none p-0 space-y-3">
            <li>
              <Link href="crud-user">Usuarios</Link>
            </li>
            <hr></hr>
            <li>
              <Link href="crud-evento">Eventos</Link>
            </li>
            <hr></hr>
            <li>
              <Link href="crud-setor">Setores</Link>
            </li>
            <hr></hr>
            <li>
              <Link href="crud-ingresso">Ingressos</Link>
            </li>
            <hr></hr>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-8 bg-white">{children}</main>
    </div>
  );
}