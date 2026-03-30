import {useActionState} from "react";
import {ProfileProps} from "@/types/user";
import {updateProfile} from "@/actions/user";
import {VscChromeClose} from "react-icons/vsc";
import {useImage} from "@/hooks/image/useImage";
import {ProfileFormState} from "@/libs/validation";
import styles from "@/styles/ReviewForm.module.css";

const initialState: ProfileFormState = {errors: {}};

export default function ProfileForm({userId, userProfile, onClose}: ProfileProps) {
    const wrappedAction = async (prevState: ProfileFormState, formData: FormData) => {
        const next = await updateProfile(prevState, formData);
        if (!next.errors || Object.keys(next.errors).length === 0) {
            onClose();
        }
        return next;
    }
    const [state, formAction] = useActionState(wrappedAction, initialState);
    const {imageSrc, handleImagePreview, handleImageError} = useImage(userProfile!);
    return (
        <div>
            <div className={styles.divider}>
                <div className={styles.top}>
                    <h3>Profile</h3>
                    <VscChromeClose className={styles.closeBtn} onClick={onClose}/>
                </div>
            </div>
            <form id="profileForm" className={styles.form} action={formAction}>
                <input type="hidden" name="userId" value={userId} />
                <div className="preview">
                    {imageSrc && <img className={styles.previewImage} src={imageSrc} onError={handleImageError} />}
                </div>
                <input type="file" name="profile"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImagePreview(file);
                }}/>
                {state?.errors?.profileFile && <p className={styles.errorMsg}>{state.errors.profileFile[0]}</p>}
            </form>
            <div className={styles.bottom}>
                <button type="submit" form="profileForm" className={styles.submitBtn}>SAVE</button>
            </div>
        </div>
    );
};