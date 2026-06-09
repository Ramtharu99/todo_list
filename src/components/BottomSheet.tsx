import React, { useEffect, useRef, useCallback } from 'react';
import {
    Animated, Dimensions, KeyboardAvoidingView, Modal,
    PanResponder, Platform, Pressable, StyleSheet, View,
} from 'react-native';

const { height: SCREEN_H } = Dimensions.get('window');

interface Props {
    visible: boolean;
    onClose: () => void;
    snapHeight?: number | string; // number = px, string = percent e.g. '55%'
    children: React.ReactNode;
}

export default function BottomSheet({ visible, onClose, snapHeight = '55%', children }: Props) {
    const sheetH =
        typeof snapHeight === 'string'
            ? SCREEN_H * (parseFloat(snapHeight) / 100)
            : snapHeight;

    const translateY = useRef(new Animated.Value(sheetH)).current;

    const open = useCallback(() => {
        Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            bounciness: 4,
            speed: 14,
        }).start();
    }, [translateY]);

    const close = useCallback(() => {
        Animated.timing(translateY, {
            toValue: sheetH,
            duration: 260,
            useNativeDriver: true,
        }).start(() => onClose());
    }, [translateY, sheetH, onClose]);

    useEffect(() => {
        if (visible) {
            translateY.setValue(sheetH);
            open();
        }
    }, [visible, open, sheetH, translateY]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: (_, g) => g.dy > 4,
            onPanResponderMove: (_, g) => {
                if (g.dy > 0) translateY.setValue(g.dy);
            },
            onPanResponderRelease: (_, g) => {
                if (g.dy > sheetH * 0.3 || g.vy > 0.5) {
                    close();
                } else {
                    Animated.spring(translateY, {
                        toValue: 0,
                        useNativeDriver: true,
                        bounciness: 4,
                    }).start();
                }
            },
        })
    ).current;

    if (!visible) return null;

    return (
        <Modal transparent visible={visible} animationType="none" onRequestClose={close}>
            {/* Backdrop */}
            <Animated.View
                style={[
                    styles.backdrop,
                    {
                        opacity: translateY.interpolate({
                            inputRange: [0, sheetH],
                            outputRange: [1, 0],
                            extrapolate: 'clamp',
                        }),
                    },
                ]}
            >
                <Pressable style={StyleSheet.absoluteFill} onPress={close} />
            </Animated.View>

            {/* Sheet */}
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                pointerEvents="box-none"
            >
                <Animated.View
                    style={[styles.sheet, { height: sheetH, transform: [{ translateY }] }]}
                >
                    {/* Drag handle */}
                    <View {...panResponder.panHandlers} style={styles.handleArea}>
                        <View style={styles.handle} />
                    </View>
                    {children}
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.45)',
    },
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: -4 },
        shadowRadius: 20,
        elevation: 16,
    },
    handleArea: {
        alignItems: 'center',
        paddingTop: 12,
        paddingBottom: 4,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#d1d5db',
    },
});
