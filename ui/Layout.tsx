import type { FC, PropsWithChildren } from "react"
import { Container } from "@mui/material"
import styles from './Layout.module.scss'

const Layout: FC<PropsWithChildren<unknown>> = ({children}) => {
    return (
        <Container className={styles.bg} maxWidth="md">
            {children}
        </Container>
    )
}

export default Layout