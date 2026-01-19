import styles from './Contacts.module.scss'

const Contacts = () => {
	return (
		<section className={styles.container}>
			<div className={styles.line} />
			<article className={styles.contactBox}>
				<h3>Контакти для запису:</h3>
				<div className={styles.ref}>ig - nvasilievva</div>
				<div className={styles.ref}>tg - vasilieva</div>
				<div className={styles.desc}>
					<span>
						*зараз запис ведеться за листом очікування. приблизний термін очікування 2 місяці
					</span>
				</div>
			</article>
			<div className={styles.line} />
		</section>
	)
}

export default Contacts