import Hero from "../../Hero/Hero"
import { Stack } from "@mui/material"
import Education from "../../Education/Education"
import AccBox from '../../AccBox/AccBox.tsx'
import Price from '../../Price/Price.tsx'
import Faq from '../../Faq/Faq.tsx'
import Carousel from '../../Carousel/Carousel.tsx'
import Contacts from '../../Contacts/Contacts.tsx'

const Home = () => {
    return (
        <Stack direction={"column"} spacing={10}>
            <Hero />
            <Education />
            <AccBox />
            <Price />
            <Faq />
            <Carousel />
            <Contacts />
        </Stack>
    )
}

export default Home