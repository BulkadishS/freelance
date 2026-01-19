import styles from './Carousel.module.scss'
import { useEffect, useState } from 'react'
import { galleryItems } from '../../data/gallery.ts'
import IconButton from '@mui/material/IconButton';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import type { IImage } from '../../data/types.ts'

const Carousel = () => {
	const totalImages:number = galleryItems.length
	const [currentImageIndex, setCurrentImageIndex] = useState<number>(0)
	const handlePreviousClick = () => {
		setCurrentImageIndex(
			currentImageIndex === 0 ? totalImages -1 : currentImageIndex - 1
		)
	}

	const handleNextClick = () => {
		setCurrentImageIndex((currentImageIndex + 1) % totalImages)
	}

	const handleButton = (id: number) => {
		setCurrentImageIndex(id % totalImages)
		console.log(currentImageIndex)
	}

	// auto-sliding(optional)
	useEffect(() => {
		const timer = setTimeout(() => {
			handleNextClick()
		}, 5000)
		return () => clearTimeout(timer)
	}, [currentImageIndex])

	return (
		<div className={styles.container}>
			<div className={styles.imageBox}>
				<IconButton className={styles.navLeft} onClick={handlePreviousClick} aria-label="previous">
					<KeyboardArrowLeftIcon fontSize={'large'} />
				</IconButton>
				<IconButton className={styles.navRight} onClick={handleNextClick} aria-label="previous">
					<KeyboardArrowRightIcon fontSize={'large'} />
				</IconButton>
				{galleryItems.map((item: IImage, itemIndex) =>
					<img
						className= { itemIndex === currentImageIndex ? styles.active : "" }
						key={itemIndex}
						src={item.src}
						alt={item.alt}
						loading='lazy'
					/>
				)}
			</div>
			<div className={styles.bulletContainer}>
				{galleryItems.map((_, itemIndex: number) =>
					<button
						className={ itemIndex === currentImageIndex ? styles.active : '' }
						key={itemIndex}
						onClick={() => handleButton(itemIndex)}
					/>
				)}
			</div>
		</div>
	)
}

export default Carousel