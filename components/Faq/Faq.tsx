import styles from './Faq.module.scss'
import { rules } from '../../data/content.ts'
import type { IRules } from '../../data/types.ts'

const Faq = () => {
	return (
		<div className={styles.container}>
			<div className={styles.title}>
				<h3>Я маю такі правила у роботі, проговоримо їх для твого і мого комфорту:</h3>
			</div>

			<div className={styles.infoContainer}>
				<ul>
					{rules.map((item: IRules, itemIndex: number) =>
						<li className={styles.listItems} key={itemIndex}>{item.title}</li>
					)}
				</ul>
			</div>

		</div>
	)
}

export default Faq