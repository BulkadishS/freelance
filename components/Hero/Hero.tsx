import { headerContent } from '../../data/content'
import styles from './Hero.module.scss'
import type { IHeader } from '../../data/types.ts'

const Hero = () => {
    const headerDesc = headerContent.map((item: IHeader, itemIndex: number) =>
        <p key={itemIndex}>{item.text}</p>
    )
    return (
        <div className={styles.hero}>
            <div className={styles.title}>
                <h1>Я — Васильєва Настя, психологиня</h1>
            </div>
            <ul className={styles.info}>
                {headerDesc}
            </ul>
        </div>
    )
}

export default Hero