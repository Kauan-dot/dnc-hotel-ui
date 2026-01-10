import { getHotelDetail } from "@/actions/hotels/actions"; 
import DetailPage from "@/component/DetailPage";
import { getFormattedPrice } from "@/helpers/format/money";
import HotelBookingDetail from "./HotelBookingForm";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import UserDetail from "@/component/UserDetail/server";
import { resolveImage } from "@/helpers/format/resolveImage";

type PageProps = {
  params: Promise<{ id: string }>
}

const HotelDetails = async ({ params }: PageProps) => {
    const session = await getServerSession();
    if (!session?.user) redirect("/login");
    
    const resolvedParams = await params;
    const hotel = await getHotelDetail(Number(resolvedParams.id));
    const imageSrc = resolveImage(
        hotel.image,
        "/no-hotel.jpg",
        "http://localhost:3000/hotel-image"
    );
    
    console.log({hotel});
    return (
        <DetailPage 
            previousPage="/" 
            title={hotel.name}
            image={{
                src: imageSrc,
                alt: `Foto do hotel ${hotel.name}`
            }}
            asideContainer={{
                title: <>{getFormattedPrice(hotel.price)} &nbsp;noite</>,
                children: <HotelBookingDetail hotel={hotel}/>
            }}
        >
            <UserDetail user={hotel.owner} />
            
            <hr className="mt-4" />
            <div className="mt-4 flex flex-col">
                <h3 className="font-bold text-2xl">Endereço</h3>
                <span className="mt-4">{hotel.address}</span>
            </div>
            <div className="mt-4 flex flex-col">
                <h3 className="font-bold text-2xl">Sobre este espaço</h3>
                <span className="mt-4">{hotel.description}</span>
            </div>
        </DetailPage>
    )
}

export default HotelDetails