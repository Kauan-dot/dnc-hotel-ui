import Link from "../component/Link";
import TextField from "../component/Form/TextField";
import ImageField from "../component/Form/ImageField";
import Pagination from "../component/Pagination";
import Alert from "../component/Alert";

export default function Home() {
  return (
    <section>
      pagina principal
      <Link href="/teste">Ir para teste</Link>
      <TextField label="Nome completo" id="full_name" name="full_name"/>
      <ImageField label="selecione a foto" id="profile_picture"/>
      <Pagination currentPage={3} destination="/" totalPages={5}/>
      <Alert type="success">Esse é um feedback de sucesso</Alert>
    </section>
  );
}
