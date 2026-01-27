

import Card from "@/components/layout/card";
import Divider from "@/components/layout/divider";
import Hero from "@/components/layout/hero";


export default function Home() {
  return (
    <div>
      <Hero />
      <Divider />
      <Card
        videoId="TONVLMf3uds"
        title="Escápate Conmigo"
        description="Una invitación a vivir una aventura juntos, dejando todo atrás."
      />

      <Card
        videoId="L9aoADU3jKQ"
        title="Devórame Despacio"
        description="Devórame Despacio es una canción sobre el deseo y la pasión."
      />

      <Card
        videoId="hzbjExWwan0"
        title="Tus Ojos Traen Certeza"
        description="Cuando estoy perdido, sus ojos me rescatan."
      />

      <Card
        videoId="D_rVjOrECNg"
        title="Arde en Calma"
        description="Una oda a esa mujer guerrera, soñadora e indomable."
      />

      <Card
        videoId="gfa5Bq7e_P0"
        title="Universos Paralelos"
        description="Una canción que explora la conexión entre dos almas destinadas a encontrarse."
      />


    </div>
  );
}
