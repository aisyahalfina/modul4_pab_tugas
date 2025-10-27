import { Button } from "native-base";

// Functional Component with props
const CustomButton = (props) => {
    return (
        <Button
            onPress={props.onPress}
            bg="#dddddd"
            borderRadius={30}
            _text={{
                fontSize: 16,
                textTransform: "uppercase",
                fontWeight: "bold",
                color: "black",
            }}
            _pressed={{
                bg: "#cccccc",
            }}
        >
            {props.text}
        </Button>
    );
};

export default CustomButton;

