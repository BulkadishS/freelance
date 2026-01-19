import { eduContent } from "../../data/content"
import styles from './Education.module.scss'
import type { IEdu } from '../../data/types.ts'

const Education = () => {

    return (
          <ul className={styles.container}>
              {eduContent.map((item: IEdu, itemIndex: number) =>
                  <li className={styles.card} key={itemIndex}>
                      <div>
                          <div><img src={item.icon}/></div>
                      </div>
                      <div className={styles.infoBlock}>
                          <div className={styles.name}>{item.title}</div>
                          <ul className={styles.nameContainer}>
                              {item.description.map((item: string, itemIndex: number) =>
                                  <li className={styles.desc} key={itemIndex}>
                                      {item}
                                  </li>
                              )}
                          </ul>
                          <p>{item.extra}</p>
                      </div>
                  </li>
              )}
          </ul>
    )
}

export default Education