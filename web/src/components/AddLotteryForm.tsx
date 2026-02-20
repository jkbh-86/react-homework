import { useState } from 'react';
import Button from '@mui/material/Button';
import { Formik, Form, Field } from 'formik';
import * as Yup from "yup";

import '../styles/LotteryForm.css';
import type { Lottery } from '../../types';
import { addLottery } from '../service/LotteryService';

interface FormContainerProps {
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

function FormikForm({onSubmit, isLoading}: FormProps) {
    const getInputContainerClass = (hasError: boolean) => {
        return `LotteryForm__InputContainer${hasError ? " LotteryForm__InputContainer--Error" : ""}`;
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
                    id: null,
                    name: values.lotteryName,
                    prize: values.lotteryPrize,
                    type: null,
                    status: null,
                });
            }}
        >
            {({ errors, touched }) => (
                <Form id="lotteryForm">
                    <div className={getInputContainerClass(errors.lotteryName && touched.lotteryName ? true : false)}>
                        <Field name="lotteryName" placeholder=""
                        id="lotteryName" className="LotteryForm__Input" />
                        <label htmlFor="lotteryName" className="LotteryForm__Label LotteryForm__Label--Floating">
                            Lottery name
                        </label>
                        {errors.lotteryName && touched.lotteryName ? (
                            <sub className="LotteryForm__ErrorDescription">{errors.lotteryName}</sub>
                        ) : null}
                    </div>
                    <div className={getInputContainerClass(errors.lotteryPrize && touched.lotteryPrize ? true : false)}>
                        <Field name="lotteryPrize" placeholder=""
                        id="lotteryPrize" className="LotteryForm__Label LotteryForm__Input" />
                        <label htmlFor="lotteryPrize" className="LotteryForm__Label LotteryForm__Label--Floating">
                            Lottery prize
                        </label>
                        {errors.lotteryPrize && touched.lotteryPrize ? (
                            <sub className="LotteryForm__ErrorDescription">{errors.lotteryPrize}</sub>
                        ) : null}
                    </div>
                    <Button
                        loading={isLoading}
                        loadingPosition="start"
                        variant="outlined"
                        className="LotteryForm__SubmitButton"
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

function AddLotteryForm({onAdd}: FormContainerProps) {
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
            onAdd(data!);
        }
    }

    return (
        <div className="LotteryForm">
            <h2 className="LotteryForm__Title">Add a new lottery</h2>
            <FormikForm onSubmit={OnFormSubmit} isLoading={isLoading} />
        </div>
    );
}

export default AddLotteryForm;