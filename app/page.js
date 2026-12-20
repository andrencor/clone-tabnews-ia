import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!response.ok) return null;
    return Number(response.headers.get("x-pagination-total-rows"));
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main className="card">
      <Confetti />
      <span className="badge">TabNews</span>
      <h1 className="title">Em Manutenção</h1>
      <p className="description">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      {total > 0 ? (
        <p className="stat">
          <strong className="stat-value">
            {total.toLocaleString("pt-BR")}
          </strong>
          <span className="stat-label">conteúdos publicados no TabNews</span>
        </p>
      ) : null}
      <a className="button" href="https://www.tabnews.com.br">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
