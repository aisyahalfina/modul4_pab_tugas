import React, { useState } from "react";
import { FlatList, TouchableOpacity, ScrollView } from "react-native";
import {
    Box,
    Image,
    Text,
    Modal,
    ModalBackdrop,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    ButtonText,
} from "@gluestack-ui/themed";

// Data berita
const datas = [
    {
        id: 1,
        title: "Telkom Indonesia Gelar Acara Site Visit Implementasi Digital Culture di Telkom University Surabaya",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/bfi_thumb/telkom-indonesia-7g41cvdgogl9rhsj4xajruxo4gwvtple82g3pv6nyhc.jpg?lossy=2&strip=1&webp=1",
        content:
            "Surabaya, 2024 — Telkom Indonesia menggelar acara Site Visit Implementasi Digital Culture di Telkom University Surabaya sebagai langkah untuk memperkuat budaya digital di lingkungan akademik.",
    },
    {
        id: 2,
        title: "Tel-U Surabaya Gelar Sosialisasi Bandung Techno Park",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/08/kekayaan-intelektual-1200x600.jpg?lossy=2&strip=1&webp=1",
        content:
            "Surabaya, Agustus 2024 — Telkom University Surabaya menunjukkan komitmennya dalam pengabdian masyarakat melalui kegiatan sosialisasi Bandung Techno Park kepada civitas akademika dan masyarakat luas.",
    },
    {
        id: 3,
        title:
            "Soft Launching Laboratorium Motion di Telkom University Surabaya",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/08/motion-capture-1200x600.jpg?lossy=2&strip=1&webp=1",
        content:
            "Surabaya, Agustus 2024 - Telkom University Surabaya menggelar soft launching dan pengenalan Laboratorium Motion pada Kamis (01/08/2024) yang dihadiri oleh Wakil Direktur Bidang Admisi dan Marketing, Agoes Windarto S.T., M.M., serta direktur Summit Feature Sendirian Berhad, Mohammad Azlan bin Mohammed Shafie. Acara ini berlangsung meriah dengan kehadiran berbagai tamu undangan yang memiliki minat yang sama […]",
    },
    {
        id: 4,
        title: "Tingkatkan Kualitas Pengelolaan Jurnal Ilmiah: Telkom University Surabaya Gelar Workshop Migrasi Web Jurnal",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/05/workshop-migrasi-web-1200x600.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, Mei 2024 - Upaya meningkatkan kualitas dan efisiensi pengelolaan jurnal ilmiah menjadi satu hal yang diutamakan, oleh karenanya pada Jumat (17/05/2024) Telkom University Surabaya menyelenggarakan acara “Workshop Migrasi Web Jurnal Telkom University Surabaya”. Acara ini menghadirkan Yoga Dwi Arianda, S.T., yang menjabat sebagai Koordinator Publikasi Ilmiah dan Jurnal Ilmiah Kemdikbudristek, sebagai pemateri utama. Kepala […]",
    },
    {
        id: 5,
        title: "Menggali Potensi Desa: Telkom University Surabaya Mendukung UMKM di Tambak Kalisogo",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Telkom-University-Surabaya-2-1200x600.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, Maret 2024 - Desa Tambak Kalisogo, Sidoarjo menjadi semarak pada 18 Januari 2024 lalu saat Tim Telkom University Surabaya yang dipimpin oleh Achmad Muzakki S.kom., M.kom bersama anggotanya Fidi Wincoko Putro, S.ST., M.Kom dan Tita Ayu Rospricilia, S.Kom., M.Kom menyelenggarakan kegiatan pengabdian masyarakat (pengmas) yang bertujuan untuk mengenalkan aplikasi untuk mempermudah akses informasi serta […]",
    },
    {
        id: 6,
        title: "Telkom University Surabaya Hadirkan Inovasi Pengganti Bantalan Roda Semi Otonom Tank Leopard berbasis Electric Forklift Khusus untuk Penguatan Alutsista TNI",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/02/tank-leopard.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, Februari 2024 - Seiring perubahan geopolitik strategis yang terjadi baik di tingkat global juga regional mendorong seluruh negara termasuk Indonesia untuk memperkuat keamanan teritorinya. Salah satu bagian terpenting yakni perlengkapan Alat Utama Sistem Senjata Tentara Nasional Indonesia (Alutsista) TNI sebagai gigi kekuatan negara. Karenanya, urgensi pembaruan alusista menjadi agenda penting sejak banyaknya pelanggaran batas […]",
    },
    {
        id: 7,
        title: "Sosialisasi PKM 2024 Bersama Tim Pemenangan Tel-U Surabaya",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/02/pkm-2024-1-1200x600.jpeg?lossy=2&strip=1&webp=1",
        content: "Surabaya, Februari 2024 - Program Kreativitas Mahasiswa (PKM) 2024 datang lagi, siapkah dirimu? PKM sebagai sebuah wadah dalam memfasilitasi potensi yang dimiliki mahasiswa Indonesia untuk mengembangkan ide, gagasan, serta ilmu yang telah dipelajari di perkuliahan kepada masyarakat. Program Kreativitas Mahasiswa menjadi langkah strategis dalam menciptakan lingkungan pembelajaran yang inspiratif. Ini merupakan kompetensi bergengsi bagi mahasiswa […]",
    },
    {
        id: 8,
        title: "Transformasi Digital Al-Barra Studio Melalui Pembuatan Website oleh Institut Teknologi Telkom Surabaya",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2023/11/transformasi-digital.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, November 2023 - Transformasi digital semakin meluas ke berbagai bidang dan menjadi kunci utama untuk mendukung perkembangan usaha di era ini. Al-Barra Studio di Kota Malang turut merasakan dampak positif dari transformasi digital ini, berkat kolaborasi dengan Tim Pengabdian kepada Masyarakat Institut Teknologi Telkom Surabaya. Tim Pengabdian kepada Masyarakat Institut Teknologi Telkom Surabaya mengunjungi […]",
    },
    {
        id: 9,
        title: "Program Pengabdian Masyarakat Telkom University Surabaya Bantu UMKM Desa Panjunan Go Digital dan Raih Pasar Internasional",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/09/umkm-go-digital-1200x600.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, September 2024 - Telkom University Kampus Surabaya melalui program Pengabdian kepada Masyarakat telah berhasil memberikan dampak signifikan terhadap Usaha Mikro, Kecil, dan Menengah (UMKM) di Desa Panjunan, Gresik. Program ini dipimpin oleh Arni Muarifah Amri, S.T., M.T., dan didukung oleh anggota tim yang terdiri dari Dr. Dyah Putri Rahmawati, Dewi Rahmawati, S.Kom., M.Kom., serta para mahasiswa seperti Deo Farady Santoso, Devit Erlingga Arafiudin, Yemima Alda Puturuhu, Raihan Siyun, dan Evi Fitriya.",
    },
    {
        id: 10,
        title: "Workshop Social Media Marketing dari INDIBIZ Memberdayakan Pedagang Lokal",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/07/social-media-marketing-1-1200x600.jpg?lossy=2&strip=1&webp=1",
        content: "Surabaya, Juli 2024 - Selasa (16/07/2024), Telkom University Surabaya menjadi tempat diselenggarakannya Workshop Social Media Marketing oleh INDIBIZ. Acara ini bertujuan untuk membekali para pedagang di Sentra Wisata Kuliner (SWK) Ketintang Surabaya dengan keterampilan penting untuk memanfaatkan media sosial sebagai alat pemasaran yang efektif. Menyadari bahwa pasar utama para pedagang adalah mahasiswa yang merupakan pengguna aktif media sosial, inisiatif ini bertujuan untuk meningkatkan strategi promosi mereka.",
    },
];

const List = () => {
    const [selectedItem, setSelectedItem] = useState(null);

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => setSelectedItem(item)}>
            <Box p="$4" borderBottomWidth={1} borderBottomColor="#c1bebec0">
                <Image
                    source={{ uri: item.image }}
                    alt={item.title}
                    h={200}
                    w="100%"
                    resizeMode="cover"
                    rounded="$lg"
                />
                <Text size="md" mt="$2" color="#0000">
                    {item.title}
                </Text>
            </Box>
        </TouchableOpacity>
    );

    return (
        <>
            <FlatList
                data={datas}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
            />

            {/* Modal Detail Artikel */}
            <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
                <ModalBackdrop />
                <ModalContent w="80%" rounded="$lg" bg="$white" maxHeight="80%">
                    {selectedItem && (
                        <ScrollView>
                            <ModalHeader>
                                <Image
                                    source={{ uri: selectedItem.image }}
                                    alt={selectedItem.title}
                                    h={180}
                                    w="100%"
                                    resizeMode="cover"
                                    rounded="$lg"
                                />
                            </ModalHeader>

                            <ModalBody px="$4">
                                <Text bold fontSize="$md" my="$2" textAlign="center" color="#000">
                                    {selectedItem.title}
                                </Text>
                                <Text fontSize="$sm" color="#0000" textAlign="justify">
                                    {selectedItem.content}
                                </Text>
                            </ModalBody>

                            <ModalFooter justifyContent="center" mt="$3">
                                <Button
                                    bg="#AA0002"
                                    onPress={() => setSelectedItem(null)}
                                    w="60%"
                                    rounded="$md"
                                >
                                    <ButtonText color="white" bold>
                                        Tutup
                                    </ButtonText>
                                </Button>
                            </ModalFooter>
                        </ScrollView>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
};

export default List;
