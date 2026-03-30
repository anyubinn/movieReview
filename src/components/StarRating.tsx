import {StarRatingProps} from "@/types/review";
import styles from "@/styles/StarRating.module.css";
import { PiStarFill, PiStarLight } from "react-icons/pi";

export default function StarRating({value, onChange, size = 24}: StarRatingProps) {

    return (
        <div className={styles.starRating}>
            {[...Array(5)].map((_, i) => (
                i < value ? (
                    <PiStarFill key={i} size={size} onClick={() => onChange(i + 1)} />
                ) : (
                    <PiStarLight key={i} size={size} onClick={() => onChange(i + 1)} />
                )
            ))}
        </div>
    )
}