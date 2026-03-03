let musicList = [
    { id: "S001", title: "Slice", artist: "Conor Price", genre: "Rap", duration: 149 },
    { id: "S002", title: "Attention", artist: "Charlie Puth", genre: "Pop", duration: 250 },
    { id: "S003", title: "Scoop", artist: "Conor Price", genre: "Rap", duration: 236 },
    { id: "S004", title: "Adamante", artist: "Bbno$", genre: "Rap", duration: 300 },
    { id: "S005", title: "Too easy", artist: "Conor Price", genre: "Rap", duration: 225 },
];
let choice;
do {
    choice = +prompt(`
        1. Khởi tạo playlist 
        2. Thêm bài hát
        3. Xóa bài hát 
        4. Hiển thị danh sách playlist 
        5. Cập nhật thông tin bài hát 
        6. Tìm bài hát
        7. Lọc bài hát theo thể loại
        8. Tính tổng thời lượng playlist
        9. Sắp xếp playlist theo thời lượng
        10. Xác định trend nhạc
        `);
    switch (choice) {
        case 1:
            console.log("Base music list");
            console.table(musicList);
            break;
        case 2:
            let askId = prompt("New music id: ");
            let check = musicList.find((value) => {
                return value.id == askId;
            })
            if (check) {
                alert("Id is already existed")
                break;
            } else {
                let askTitle = prompt("New music tile: ");
                let checkTitle = musicList.find((value) => {
                    return value.title == askTitle;
                })
                if (checkTitle) {
                    let askAritist = prompt("Artist name: ");
                    let checkArtist = musicList.find((value) => {
                        return value.artist == askAritist;
                    })
                    if (checkArtist) {
                        alert("The song is already in the playlist")
                        break;
                    } else {
                        let askDuration = +prompt("Music duration: ");
                        if (askDuration < 0) {
                            alert("Duration should be bigger than 0");
                            break;
                        } else {
                            let askGenre = prompt("Music genre: ");
                            blankObject = {
                                id: askId,
                                title: askTitle,
                                artist: askAritist,
                                duration: askDuration,
                                genre: askGenre,
                            }
                            musicList.push(blankObject);
                            alert("Added a new song to the list!")
                        }
                    }
                } else {
                    askAritist = prompt("Artist name: ");
                    askDuration = +prompt("Music duration: ");
                    askGenre = prompt("Music genre: ");
                    let blankObject = {
                        id: askId,
                        title: askTitle,
                        artist: askAritist,
                        duration: askDuration,
                        genre: askGenre,
                    }
                    musicList.push(blankObject);
                    alert("Added a new song to the list!")
                }
            }
            break;
        case 3:
            let delTitle = prompt("Enter the title of the song that you want to delete: ");
            let checkDel = musicList.find((value) => {
                return value.title == delTitle;
            })
            if (!checkDel) {
                alert(`The song ${delTitle} does not exist in the list`);
            } else {
                confirm("Are you sure that you want to delete this song out of the list?")
                if (confirm) {
                    alert("You have been canceled this action");
                } else {
                    delete checkDel.id;
                    delete checkDel.title;
                    delete checkDel.artist;
                    delete checkDel.duration;
                    delete checkDel.genre;
                    alert("Deleted song information")
                }
            }
            break;
        case 4:
            console.table(musicList);

            break;
        case 5:
            let updTitle = prompt("Enter the title of the song that you want to update information: ");
            let checkUpd = musicList.find((value) => {
                return value.title == updTitle;
            })
            if (!checkUpd) {
                alert(`The song ${updTitle} does not exist in the list`);
            } else {
                let updDuration = +prompt("Enter the new duration of the song");
                if (updDuration < 0) {
                    alert("Duration of the song should be bigger than 0");
                    break;
                } else {
                    let updGenre = prompt("Enter the new genre of the song: ");
                    checkUpd.duration = updDuration || checkUpd.duration;
                    checkUpd.genre = updGenre || checkUpd.genre;
                    alert("Updated infotmation")
                }
            }
            break;
        case 6:
            let decision;
            do {
                decision = +prompt(`
                    1. Find through title
                    2. Find by name of artist
                    0. Exit
                    `)
                switch (decision) {
                    case 1:
                        let findTitle = prompt("Enter the title of the song that you want to find information: ");
                        let checkFind = musicList.find((value) => {
                            return value.title == findTitle;
                        })
                        if (!checkFind) {
                            alert(`The song ${findTitle} does not exist in the list`);
                        } else {
                            alert(`Song that have been found: ${checkFind.title} - ${checkFind.artist}, Genre: ${checkFind.genre}, Duration: ${checkFind.duration} seconds `);

                        }
                        break;
                    case 2:
                        let findArtist = prompt("Enter the arttits name that you want to find song information: ");
                        let checkFindArt = musicList.find((value) => {
                            return value.artist == findArtist;
                        })
                        if (!checkFindArt) {
                            alert(`The song made by ${findArtist} does not exist in the list`);
                        } else {
                            alert(`Song that have been found: ${checkFindArt.title} - ${checkFindArt.artist}, Genre: ${checkFindArt.genre}, Duration: ${checkFindArt.duration} seconds `);

                        }
                        break;
                    case 0:
                        alert("See you again")
                        break;
                    default:
                        alert("Invailid choice, please choose another one")
                        break;
                }
            } while (decision != 0);
            break;
        case 7:
            let filterByGenre = prompt("Enter the genre of the song that you want to show up the list: ");
                let checkFilter = musicList.find((value)=>{
                    return value.genre==filterByGenre;
                })
                if(!checkFilter){
                    alert(`The song that have ${filterByGenre} genre does not exist!`)
                }else{
                    console.table(`id: ${checkFilter.id} - title: ${checkFilter.title} - artits: ${checkFilter.artist} - genre: ${checkFilter.genre} - duration: ${checkFilter.duration} seconds`)
                    alert("Check out result in console!")
                }
            break;
        case 8:
                let totalDuration = musicList.reduce((acc,value)=>{
                    return acc+value.duration;
                },0);
                alert(`Total duration of the playlist: ${(totalDuration/60).toFixed(0)} minutes ${totalDuration%60} seconds. Total song that exist in the playlist: ${musicList.length} song`)
            break;
        case 9:
            let pick;
            do {
                pick = +prompt(`
                    1. Increase list arrange by duration
                    2. Decreaselist arrange by duration
                    0. Exit
                    `)
                    switch (pick) {
                        case 1:
                            let increaseByDuration = musicList.sort((valuea,valueb)=>{
                                return valuea.duration - valueb.duration;
                            })
                            console.table(increaseByDuration);
                            alert("Check result in console!")
                            break;
                        case 2:
                            let DecreaseByDuration = musicList.sort((valuea,valueb)=>{
                                return valueb.duration - valuea.duration;
                            })
                            console.table(DecreaseByDuration);
                            alert("Check result in console!")
                            break;
                        case 0:
                            alert("See you again")
                            break;
                        default:
                            alert("Invailid choice, please choose another")
                            break;
                    }
            } while (pick!=0);
            break;
        case 10:
            console.log("Treding list ");
            let calculatePopGenre = musicList.filter((value)=>{
                return value.genre == "Pop";
            })
            let countPopGenre = 0;
            let finalPop = calculatePopGenre.forEach((value)=>{
                countPopGenre++;
            })

            let calculateRapGenre = musicList.filter((value)=>{
                return value.genre == "Rap";
            })
            let countRapGenre = 0;
            let finalRap = calculateRapGenre.forEach((value)=>{
                countRapGenre++;
            })
            
            let calculateBalladGenre = musicList.filter((value)=>{
                return value.genre == "Ballad";
            })
            let countBalladGenre = 0;
            let finalBallad = calculateBalladGenre.forEach((value)=>{
                countBalladGenre++;
            })

            let calculateRockGenre = musicList.filter((value)=>{
                return value.genre == "Rock";
            })
            let countRockGenre = 0;
            let finalRock = calculateRockGenre.forEach((value)=>{
                countRockGenre++;
            })

            let calculateElectronicGenre = musicList.filter((value)=>{
                return value.genre == "Electronic";
            })
            let countElectronicGenre = 0;
            let finalElectronic = calculateElectronicGenre.forEach((value)=>{
                countElectronicGenre++;
            })

            let calculateIndieGenre = musicList.filter((value)=>{
                return value.genre == "Indie";
            })
            let countIndieGenre = 0;
            let finalIndie = calculateIndieGenre.forEach((value)=>{
                countIndieGenre++;
            })
            let max = countRapGenre ;
            if(max<countPopGenre){
                alert(`Current popular music genre is Pop.
                        Total song in play list ${max}
                        Playlist is on mainstream try out indie or rock to be more personal
                    `);

            }else if(max<countRapGenre){
                max=countRapGenre;
                alert(`Current popular music genre is Rap
                    Total song in play list ${max}
                    Playlist is on mainstream try out indie or rock to be more personal
                    `);
            }else if(max<countBalladGenre){
                max=countBalladGenre;
                alert(`Current popular music genre is Ballad
                    Total song in play list ${max}
                    Playlist on good balance, keep going
                    `)
            }else if(max<countElectronicGenre){
                max = countElectronicGenre;
                alert(`Current popular music genre is Electronic
                        Total song in play list ${max}
                        Playlist on good balance, keep going
                    `)
            }else if(max<countRockGenre){
                max =countRockGenre;
                alert(`Current popular music genre is Rock
                        Total song in play list ${max}
                        Your playlist is sick! Keep your love with underground
                        `)
            }else if(max<countIndieGenre){
                max = countIndieGenre;
                alert(`Current popular music genre is Indie
                        Total song in play list ${max}
                        Your playlist is sick! Keep your love with underground
                    `)
            }

            
            break;
        case 0:
            alert("See you again")
            break;
        default:
            alert("Invailid choice, please choose another")
            break;
    }
} while (choice != 0);