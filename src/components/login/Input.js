import React from 'react';
import { 
    View, 
    Image, 
    TextInput,
    StyleSheet, 
    TouchableWithoutFeedback,
} from 'react-native';
import colors from '../../theme/colors';

export default function Input(props) {
    const {
        placeholder, 
        secure = false, 
        leadingIcon, 
        endingIcon,
        endingAction = ()=>{},
        keyboardType = 'default',
        autoCapitalize = 'sentences',
    } = props;

    return <View style={styles.inputGroup}>
        { !leadingIcon ? null: 
            <Image
                source={leadingIcon}
                style={styles.inputIcon}
                resizeMode="contain"
            />
        }
        <TextInput
            placeholder={placeholder}
            secureTextEntry={secure}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            placeholderTextColor="#fff"
            style={[styles.inputField, endingIcon ? styles.inputEndingSpace:{}]}
        />
        { !endingIcon ? null :
            <TouchableWithoutFeedback onPress={endingAction}>
                <View style={styles.endingAction}>
                    <Image
                        source={endingIcon}
                        style={[styles.inputIcon, styles.inputEndingIcon]}
                        resizeMode="contain"
                    />
                </View>
            </TouchableWithoutFeedback>
        }
    </View>
}


const styles = StyleSheet.create({
    inputGroup:{
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        backgroundColor: colors.overlayInput,
        borderWidth: 1,
        borderColor: 'rgba(212, 168, 87, 0.35)',
    },
    inputIcon:{
        width: 15,
        height: 15,
        marginRight: 20,
    },
    inputEndingIcon:{
        width: 20,
        height: 20,
        marginRight: 0,
    },
    inputField:{
        flex: 1,
        color: '#fff',
        fontSize: 13,
    },
    inputEndingSpace:{
        marginRight: 8,
    },
    endingAction:{
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
});