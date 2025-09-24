import LogInForm from "../LogInForm";
import RestaurantFacilities from "../RestaurantFacilities";
import BorderImage from "../BorderImage";
import OurChefs from "../OurChefs";

export default function LogInWrapper() {
    return (
        <div>
            <LogInForm />
            <RestaurantFacilities />
            <BorderImage />
            <OurChefs />
        </div>
    );
}