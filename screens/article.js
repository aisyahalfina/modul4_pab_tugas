import React from "react";
import { ScrollView, Alert } from "react-native";
import {
    Box,
    Image,
    Text,
    Button,
    ButtonText,
    Divider,
} from "@gluestack-ui/themed";

// Functional Component
const Article = () => {
    const buttonHandler = () => {
        Alert.alert("Button Handler");
    };

    return (
        <ScrollView>
            {/* Logo */}
            <Box alignItems="center" my="$4">
                <Image
                    source={{
                        uri: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/logo-telkom-university-surabaya-color-300x133.png?lossy=2&strip=1&webp=1",
                    }}
                    alt="Telkom University Surabaya"
                    h={100}
                    w="100%"
                    resizeMode="contain"
                />
            </Box>

            {/* Title */}
            <Box bg="$gray100" px="$4" py="$5">
                <Text fontSize="$2xl" fontWeight="$bold" color="#000">
                    Solusi Inovatif Penurunan Angka Stunting, Mahasiswa Telkom University
                    Sabet Penghargaan di Innovillage 2023
                </Text>
            </Box>

            {/* Content */}
            <Box p="$4">
                <Image
                    source={{
                        uri: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Innovillage-2023-1200x600.jpeg",
                    }}
                    alt="Innovillage 2023"
                    h={220}
                    w="100%"
                    resizeMode="cover"
                    rounded="$lg"
                />

                {/* Paragraf */}
                <Text mt="$4" color="#000" textAlign="justify">
                    <Text fontWeight="$bold">Surabaya, Maret 2024</Text> - Gelombang
                    kebanggaan kembali datang bagi Telkom University Surabaya, tim
                    mahasiswa Telkom University Surabaya yang menamakan diri mereka
                    Connect Care Pediatrics berhasil meraih prestasi gemilang dalam
                    kompetisi Innovillage 2023 yang diumumkan pada tanggal 09 Maret 2024,
                    bertempat di Auditorium Gedung Damar, Telkom University. Sebuah
                    kompetisi sosial project bergengsi ini diselenggarakan untuk mewadahi
                    mahasiswa melakukan kegiatan sosial yang dapat mengatasi permasalahan
                    masyarakat.
                </Text>

                <Text mt="$3" color="#000" textAlign="justify">
                    Melalui inovasi proyek berjudul "Pembuatan IoT dan Perancangan Website
                    'Connect Pediatrics' Untuk Monitoring Kesehatan Balita pada Posyandu",
                    tim yang digawangi oleh Rendy Adi Fatma Saputra, Daffa Fakhuddin
                    Arrozy, dan Johanes Abner Sebastian, bersama dengan dosen pembimbing
                    Eka Sari Oktarina S.Kom, M.Eng, berhasil menciptakan inovasi luar
                    biasa yang mendukung tujuan pembangunan berkelanjutan dan meraih
                    predikat "Best Stunting Reduction Solution".
                </Text>

                <Text mt="$3" color="#000" textAlign="justify">
                    “Proyek ini fokus pada penurunan angka stunting dengan menghadirkan
                    solusi inovatif berupa alat IoT yang terintegrasi dengan website. Alat
                    ini tidak hanya mengukur berat badan dan tinggi badan balita, tetapi
                    juga merekam data secara otomatis ke dalam database yang dapat diakses
                    oleh orang tua,” jelas Rendy.
                </Text>

                <Text mt="$3" color="#000" textAlign="justify">
                    Sementara itu, anggota tim lainnya berbagi pengalaman menarik selama
                    menjalankan proyek. “Program Innovillage ini seru dan memotivasi. Kami
                    banyak keluar dari zona nyaman, menerapkan materi kuliah ke dalam
                    kehidupan nyata masyarakat,” ujar Daffa. Johanes menambahkan, “Kami
                    belajar bagaimana berinteraksi dengan masyarakat yang jarang terpapar
                    teknologi, serta melihat permasalahan dari sudut pandang baru.”
                </Text>

                <Text mt="$3" color="#000" textAlign="justify">
                    Keberhasilan tim mahasiswa Connect Care Pediatrics ini bukan hanya
                    sekadar pencapaian dalam sebuah kompetisi, melainkan bukti nyata
                    kemampuan mereka dalam menerapkan pengetahuan dan keterampilan untuk
                    memecahkan permasalahan sehari-hari.
                </Text>

                <Text mt="$3" color="#000" textAlign="justify">
                    Detail menarik dari proyek Innovillage ini bisa langsung dilihat di
                    Instagram connectcare.pediatrics
                </Text>

                {/* Garis pemisah */}
                <Divider my="$4" bg="$gray400" />

                {/* Tombol Share */}
                <Button
                    bg="#AA0002"
                    rounded="$md"
                    alignSelf="center"
                    w="50%"
                    onPress={buttonHandler}
                >
                    <ButtonText color="white" fontWeight="$bold">
                        Share
                    </ButtonText>
                </Button>

                <Box h="$10" />
            </Box>
        </ScrollView>
    );
};

export default Article;
