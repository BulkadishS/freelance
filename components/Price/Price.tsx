import styles from './Price.module.scss'
import { priceList } from '../../data/content.ts'
import type { IPrice } from '../../data/types.ts'

const Price = () => {
	return (
		<div className={styles.container}>
			<div className={styles.title}>
				<h2>Ціни</h2>
			</div>
			{priceList.map((item: IPrice, itemIndex: number) =>
				<div key={itemIndex} className={styles.priceContainer}>
					<div className={styles.topContent}>
						<div className={styles.priceList}>
							<div>{item.title}</div>
							<div>{item.price}</div>
						</div>
					</div>
					<div className={styles.bottomContent}>
						{item.desc}
					</div>
				</div>
			)}
		</div>
	)
}

export default Price