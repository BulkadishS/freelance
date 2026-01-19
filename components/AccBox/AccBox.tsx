import { Accordion } from '@mui/material'
import { AccordionSummary } from '@mui/material'
import { AccordionDetails } from '@mui/material'
import styles from './AccBox.module.scss'
import { askContent } from '../../data/content.ts'
import AddIcon from '@mui/icons-material/Add';
import type { IAsk } from '../../data/types.ts'

const AccBox = () => {

    return (
      <div className={styles.container}>
          <h2 className={styles.title}>З якими запитами я працюю</h2>
        {askContent.map((item: IAsk, itemIndex: number) =>
          <div key={itemIndex} className={styles.box}>
            <Accordion elevation={0} className={styles.accordion}>
              <AccordionSummary
                sx={{
                  '& .MuiAccordionSummary-expandIconWrapper': {
                    transition: '0.3s',
                  },
                  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
                    transform: 'rotate(-45deg)',
                  },
                }}
                expandIcon = {<AddIcon color={'primary'} fontSize={'large'} />}
                aria-controls={item.openable}
                id={item.title}
              >
                <h2 className={styles.accTitle}>{item.title}</h2>
              </AccordionSummary>
              <AccordionDetails>
                <div className={styles.info}>{item.openable}</div>
              </AccordionDetails>
            </Accordion>
          </div>
        )}
      </div>
    )
}

export default AccBox