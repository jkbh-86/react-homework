import { useState } from 'react';
import Button from '@mui/material/Button';
import { Formik, Form, Field } from 'formik';
import * as Yup from "yup";
import '../styles/AddLotteryForm.css';
import type { Lottery } from '../../types';
import { addLottery } from '../service/LotteryService';

interface FormContainerProps {
    useFormikForm: boolean;
    onAdd: (lottery: Lottery) => void;
}

interface FormProps {
    isLoading: boolean;
    onSubmit: (lottery: Lottery) => void;
}

const LotterySchema = Yup.object().shape({
    lotteryName: Yup.string()
        .min(4, 'name must be at least 4 characters')
        .required('name is required'),
    lotteryPrize: Yup.string()
        .min(4, 'prize must be at least 4 characters')
        .required('prize is required')
});

/**
 * NOTE: ABANDONED IN FAVOUR OF USING FORMIK 
 * Manual form for adding a new lottery
 * */
function ManualForm({onSubmit, isLoading}: FormProps) {
    const [lotteryName, setLotteryName] = useState('');
    const [lotteryNameValid, setLotteryNameValid] = useState(false);
    const [lotteryPrize, setLotteryPrize] = useState('');
    const [buttonEnabled, setButtonEnabled] = useState(false);

    function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) { 
        setLotteryName(e.target.value);
        console.log(lotteryName);
        handleButtonState();
    }

    function handlePrizeChange (e: React.ChangeEvent<HTMLInputElement>) { 
        setLotteryPrize(e.target.value);
        console.log(lotteryPrize);
        handleButtonState();
    }

    function handleButtonState () {
        if (lotteryName && lotteryPrize) {
            setButtonEnabled(true);
        }
        else {
            setButtonEnabled(false);
        }
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) { 
        e.preventDefault();
        onSubmit({
            name: lotteryName,
            prize: lotteryPrize,
            type: null,
        });
    }

    return (
        <form id="lotteryForm" onSubmit={e => handleSubmit(e)}>
            <label htmlFor="lotteryName">
                <input name="lotteryName" placeholder="Lottery name"
                    id="lotteryName" className="AddLotteryForm__Input"
                    type="text"
                    onChange={e => handleNameChange(e)}
                />
            </label>
            <label htmlFor="lotteryPrize">
                <input name="lotteryPrize" placeholder="Lottery prize"
                    id="lotteryPrize" className="AddLotteryForm__Input"
                    type="text"
                    onChange={e => handlePrizeChange(e)}
                />
            </label>
            <button className="AddLotteryForm__SubmitButton" type="submit"
                    disabled={!buttonEnabled && !isLoading}>Add</button>
        </form>
    );
}

function FormikForm({onSubmit, isLoading}: FormProps) {
    const getInputContainerClass = (hasError: boolean) => {
        return `AddLotteryForm__InputContainer${hasError ? " AddLotteryForm__InputContainer--Error" : ""}`;
    };

    return (
        <Formik
            initialValues={{
                lotteryName: "",
                lotteryPrize: ""
            }}            
            validationSchema={LotterySchema}
            onSubmit={values => {
                console.log("Formik form values:", values);
                onSubmit({
                    name: values.lotteryName,
                    prize: values.lotteryPrize,
                    type: null,
                });
            }}
        >
            {({ errors, touched }) => (
                <Form id="lotteryForm">
                    <div className={getInputContainerClass(errors.lotteryName && touched.lotteryName ? true : false)}>
                        <Field name="lotteryName" placeholder=""
                        id="lotteryName" className="AddLotteryForm__Input" />
                        <label htmlFor="lotteryName" className="AddLotteryForm__Label AddLotteryForm__Label--Floating">
                            Lottery name
                        </label>
                        {errors.lotteryName && touched.lotteryName ? (
                            <sub className="AddLotteryForm__ErrorDescription">{errors.lotteryName}</sub>
                        ) : null}
                    </div>
                    <div className={getInputContainerClass(errors.lotteryPrize && touched.lotteryPrize ? true : false)}>
                        <Field name="lotteryPrize" placeholder=""
                        id="lotteryPrize" className="AddLotteryForm__Label AddLotteryForm__Input" />
                        <label htmlFor="lotteryPrize" className="AddLotteryForm__Label AddLotteryForm__Label--Floating">
                            Lottery prize
                        </label>
                        {errors.lotteryPrize && touched.lotteryPrize ? (
                            <sub className="AddLotteryForm__ErrorDescription">{errors.lotteryPrize}</sub>
                        ) : null}
                    </div>
                    <Button
                        loading={isLoading}
                        loadingPosition="start"
                        variant="outlined"
                        className="AddLotteryForm__SubmitButton"
                        type="submit"
                        disabled={(errors.lotteryName || errors.lotteryPrize) ? true : false}
                    >
                        Add
                    </Button>
                </Form>
            )}
        </Formik>
    );
}

function AddLotteryForm({useFormikForm, onAdd}: FormContainerProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const OnFormSubmit = async (lottery: Lottery) => {
        setIsLoading(true);

        console.log("Form submitted with values: ", lottery);

        // Default lottery type to 'simple'
        lottery.type = 'simple';        
        let { data, error } = await addLottery(lottery);
        
        setIsLoading(false);

        if (!data && error) {
            console.log('API error: ', error);
            setError(error.message);
        } else {
            console.log(`API returned: `, data);
            onAdd(data);
        }
    }

    return (
        <div className="AddLotteryForm">
            <h2 className="AddLotteryForm__Title">Add a new lottery</h2>
            {useFormikForm ? 
            <FormikForm onSubmit={OnFormSubmit} isLoading={isLoading} /> : 
            <ManualForm onSubmit={OnFormSubmit} isLoading={isLoading} />}
        </div>
    );
}

export default AddLotteryForm;