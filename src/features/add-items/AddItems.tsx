import type { JSX } from "react"
import { useState } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import styles from "./AddItems.module.css"
import {
  decrement,
  increment,
  incrementAsync,
  incrementByAmount,
  incrementIfOdd,
  selectCount,
  selectStatus,
} from "./AddItemsSlice"
import { Box, Button } from "@mui/material"

export const AddItems = (): JSX.Element => {
  const dispatch = useAppDispatch()
  const count = useAppSelector(selectCount)
  const status = useAppSelector(selectStatus)
  const [incrementAmount, setIncrementAmount] = useState("2")

  const incrementValue = Number(incrementAmount) || 0

  return (
    <div>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        <Button
          onClick={() => dispatch(increment())}
          color="customBlue"
          variant="outlined"
        >
          +
        </Button>
        <Button
          onClick={() => dispatch(increment())}
          color="customBlue"
          variant="outlined"
        >
          -
        </Button>
        <label aria-label="Count" className={styles.value}>
          {count}
        </label>
      </Box>
      <div className={styles.row}>
        <input
          className={styles.textbox}
          aria-label="Set increment amount"
          value={count}
          type="number"
          onChange={e => {
            dispatch(incrementAsync(+e.target.value))
          }}
        />
        <Button
          variant="contained"
          onClick={() => dispatch(incrementByAmount(incrementValue))}
        >
          Add Amount
        </Button>
        <Button
          className={styles.asyncButton}
          disabled={status !== "idle"}
          onClick={() => {
            void dispatch(incrementAsync(incrementValue))
          }}
        >
          Add Async
        </Button>
      </div>
    </div>
  )
}
