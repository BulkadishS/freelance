export interface IHeader {
	id: number
	text: string
}

export interface IEdu {
	id: string
	title: string
	icon: string
	description: string[]
	extra?: string
}

export interface IAsk {
	id: number
	title: string
	openable: string
}

export interface IPrice {
	id: string
	title: string
	price: string
	desc: string
}

export interface IRules {
	id: number
	title: string
}

export interface IImage {
	src: string
	alt: string
}