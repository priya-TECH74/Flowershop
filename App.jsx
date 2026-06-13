import React, { useState } from 'react';
import './App.css'; 

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const flowers = [
    { id: 1, name: 'Red Velvet Rose', price: '₹29', tag: 'Bright', img: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTEhMVFRUXFxcVFRcVGBcXGBcVFxUXFxgVFxgYHSggGBolGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGi0mHyYtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIARoAsgMBIgACEQEDEQH/xAAbAAADAAMBAQAAAAAAAAAAAAADBAUAAgYBB//EAD0QAAEDAgQEAwYFAwQBBQEAAAEAAhEDIQQSMUEFUWFxIoGRBhMyobHBFEJS0fBy4fEVIzOCkkNiY7LCFv/EABsBAAIDAQEBAAAAAAAAAAAAAAIDAAEEBQYH/8QAMBEAAgIBBAEDAgMIAwAAAAAAAAECEQMEEiExUQUTQSJxYYGhFBUWQlLB0fAyYpH/2gAMAwEAAhEDEQA/AFKuFSuIIptmU7iOIMIsVyXtBxTUBJkcVRt0hPiHGvEQEmzHyZKlPkmSsDoUSo3rFFIexmIlLUMPmKGQmsHVyoglwuB2nhQ0JDHPvZMYrF2U55JUJFfLBheogpLVtOSoMs1hYGEpn3a9AUsHcKFq0TT2pdwUsOLsym6DK6DDY0BgkrnwFtmMQqasHLBSK1Xi3JI4jiDnb2SZC9AUUUi44oxPQ5ehy1KyFYVI3LlrK8WSoXQTMsWixQHaWKXEahtshV35tVlSGhIvryqoRGF8pDQprSpSCHTxC1qViVKC2uwwathTS7HlOUnSoypcASxexCdFIJas2EIKlZ4CFgACX94szq6C2sYF1uGIdLVHOigLE8SUmSn6tOUu7DlWOhJIE1erMhC8hWHaZi9WZVkKyrMhYAtgFhChLNSF4QiZV44KE3ApWL3KvVCwuIxGYIAWZVuGKMLiPR40IjGysY2VRoYOyFtITOaEHMhOYKEV+FWMw8IbQqUk0MYgwLBRq1UlVahMQlX4eVE0VBpPkSptlMUqC3p0oTVJRsOU/BlGgtzSRGlYVViLYu6mvAxEfqm8Hgw4EvzNH5YiTzN9lLNel0ubUz2YlbJVdgCQKsY/hj7lnjHlm9P2UghEmvgbl02XTvbkVMyVi8hYiQs9AW0LGFbhwVlGpWj0RxQ3KEBysW+RYoFYSmyUZ7LLfCsTNSkhFOdMDgMPJkqw4ACApAqFuiLTxvVLkmxU03yMuC8WNrAr2EugKNXBagLKjwi4MZjAVqydC9amvaFIroK/DYYHAg2JMnlstsFhYGdw/pH/AOkbT+TXodLPWZlih+f4AqGBa0DO0F2rpm3QDonsRh8HkAbSl/Mlwv8A0gwlyCVlNk6EedggUmj6TD0jRxhGOxcfh39zaixjfgY1p5gX9TJQcTUJMnsvXEg/E31BQ3Uz/OfJDKV8G3HixY1WNJfZUBddL4vhjapkHK6RPJwm/Z3VVPdBtiATv0Xv4afhHl16KQbRn1WjxajHtyI5biFam2af4YMcLAlz8wv8RmxnpZTV12PwgqsLDZw+AnYifCehlcx7mCQ6xFiOvJaYy3I8J6l6dLSTruL6YuDsiCiYkiBzNp7K7w/hYHiqNk2ytO3Vw+yol0yHSWkEEbQbaIJZUnRt0voObNh9yTrwjjytZTuKwpY4sdqPmNj6IBoplo4M4uEnGXa4Brxb+6WKWDZSwzE2/RBa1buBVGZuxGslnJqqxLFqobF8HnvSF6cYUN7U3wfB53hxEsafF1OzR5/KVOPk0afA801CK5YTC8PrVBmiBzcYnsNSrfBcO2k+XkOsdy0CfnpKytiC4nYckMDySHld8Hr8PoOkivrTkXcVxbO7wU2MEAQ0TtG6XfiSbEk/RLVDk8M7STsSlKtSbBU8kmdvDj0+nhWOKX2G/wAQLx6TqhOcT+ySxFL3cEnXfbsOa3FXM2QbjTqhcWDHVp2n2Gn+6LRr5Tb0QKb5a+bWgeZAXuOdTpsYP/Udexnwc3dSooN9FS1SgrfRQoVWuN5HM6j0TBqZTG/P7qRwmrmcR/7TPSL/AGKcx1XKWDfJPcZnR90y2ojsWojJWwuLrtcNPFz6KWabc5eBmc6NYsRa3eEc3SFKS8t5IIybYnVrG3G1fPH3LWMwvunFhIcYEnqRJCNh8PSNNznudnB8IbHKZM3PktK+HAgNcHmLxseQnUKdjsS6mwlph0gTuJ3Eokuei9RmWPTvI30rJnGz/uDmGAO7yTHoQp5qJirUzElxkm57pHEuvATkj5xqM3v5pZPLs294FiVlYioX7Z0tKnJTjsLZaMe0ORa2PaAi+DF2Tq9BIVoCLjuIzYInA6LKmc1G5iIgEmIvJPNA+DbpNLLPkWNdvyTWsc4w0Ek8pXR0KbabWsFw3U8zuf5yT/hbTdla1si+UR0le8JwjXtc43vkAmLwDPzskzlupI9r6f6WtFcpO5PwJVaMAmRAiY5HQ/IpCpi4tuT6BUcTU93EjNBLHN/UPy9t/RCfWovGWo14iwdbOOk/mb0KuMV8jc2Wbe2L5PK+Jz0s41aQ13Q7HsY+S19nnNdUcXmwA8romFwFOSBVJDm5cpYZ1nZxFoXtHB0KRu5zjpr+yJKKdlYlnlOLl0u+R72gpU3DMzxgEOgchqOhiVztLEAkwIbNt4BOk9lZdxNrWhrWNIHOT90szE0x8NGiDzyz/wDYkKpSTC1GOUsqlGS8McaywtaLD7kKc3hrn1C+r+Y+BoPidsCf0jvdNPx7ndeQH2AVNtMUGZ3GXxbkCfyt+56IIXyzTqMWPMo30uRbFMaxvu2gAgS6NzFhOpgR6qNWxU1D0ho8rH5ymDWJOYnSSTvpMqPSMknmSVcVaMWpz7ZQjDhF6k5a1bGd3CD5W/ZCw1S11riMQHOa0bb90EF9R0M2SLxJvsqYNtpKke0uMBc0bgX+g+QVgPDWSdT8K5LiWJ946YiLeidFW7OR61nUdL7d8t/oKOqFDLlkojGSmnk7S5BXWJj3SxSyvcQ++tLigYhhKWY4yn2mQh6M9KInSwpJXRcAoZXOHNv3H90nRcAqfBqs1QOh+ijfBr9PyP8Aa8b/ABQ7xAxTMclN4RijnDB+cgdiquPbmaW87LlXOLTOhHLYhJSVnvNblnjcZrwdXjqOZpYHEHrvGnmDMdyoZxpEMqsDy3d2YOja8gxCf4TxQ1CQ9oLmgGdJ8VzbyQcbh6T3l0PaT1BA5mN+yNUuzNmj71ZcP5oTrY0n4WtYIiGSLdSTJS6McE8aQ4c2n7G62oUTMRfr9+Sp0LSl00wKJQw7nuDWCSf5J6Jo0qbf+R0n9NOHHzcbD5odfipHhpD3bdw0+J3VztSokSTS7KTDSw1ic9SNvkJ/L9VH4jxF1QyTpoBoAlZQzcwiFZM8nHauEGe+GHm7Xt/lK4YXPdHbSdUeGsBdyA5c+3VXeG8LbSAc+Hv16N/cqKkmKxYMmozJRXC/8PeH8NhpfVkNAkNFi7l2CXbQDqoAAFjPa/z0XvFOJycoNhr1PLy+62wZ3I8REdm/p+8oOnZ1NsZyWKPLTHcS0OkEWAvtYW8lyzcE3NcktnQWJE8yDFui6fF4ohjogEAmcoGyi8OZ7zKHEMaM3i11vCKD+TP6vhxzyQjt5S/QB/oocCWEtAP5rgdy0fZajhrRq/0b+5VGk1NvpMblLXS7V1rA7AE/F6KnkoRD0bDNKVdkX/Tf/mZ5hyxXfxDv1fJv7LEPvBfw/i/1k2nwtbnh3JdX7iTYJfFhrBeAmcPo+ee5JnMv4c4BF9nmf75B2a4/RWKeIY62vb+WQ6TqdMucLkgttfXVDaR2vSNNmyamDUXSfL+AuKqeIwuf4nQg5hofqqVXEiTYoTqzXCCkqfNn0PVQhlx7L5+CVwytkqtOx8J89PnCs1mKNiMKQZFxNiP5qqtEvc0S12bQiD6pzpo5mhbhKWORoHQtX4iZGyPTwdR0ww2528r79EL8BVJtTd8h9SkqJtnN1QjXp7hKkq0OFVTs0d3D7StzwEfnqCdsgk+ZKfHhHPyafJPmEWQC5UcFwo/HVPu2xafid2bqLblWcNgKVIZhED81QiR2tE9FI4lxUPkNaQOZMyPQQrFvTRx85nz4/wAlinUpMZ4IYw7zd3fdykY7ikghmn6v2UqpVWrBmVV5KyeoTcfaxpL7DNCiXEE9z/OqtYcWSGGAAlxsJJ6AIeI4u2IpAzbxG0eSBpyfBo02fDpI3N/U/j5YbjFWwYNT8XQa/NAoMAAiYI3jXQ/NJtqExNyJudbmbpyiEUltjSM2PK8+Z5Jf6im2pLA2TrMQAJMCZ1R6OVlWKozNEggG0+Wo05JFoMKfxXEuaA0GJEmNhskxi3I6Gp1UNPhcn0WnBpMgwNhOyxcffqsWj2jifxCv6P1O64f7QtgzqjHhlbFnMym5zNtgZ5uMCOmvZS+C8IayqHYxrg0H4YJP/YDQaLuDxsbfCIAGjQImGjSFcYROd6b6U93uTj+TJh9kcW8yTQYIAjPAsI0Y0oVT2LxQ3ou7PP3aFTqe07BoHHzj91n/APRVchqD3TR+UOJc4nTQaecKOGLyz0yeqXCpL7EKt7IYyP8Ajaez2kqHi8DUpuLKjS1w2Oq6oe0eMqEBr4J/S1o+Zt5pXjj6wLfxNQOlstJcHNg8iBqltQr6Rm3JurNJEjhzzSEy0uOwgw3kZFinmcVkgOkdZJ+Sl4jHUoIBkWvlgiNgeX1U+rxDYX7oak+gv2rFhjVr7nVHEcjIQzXgXPquOOOdtbtI+iBVxjzbO71KYotip+uY4riJ2AxQ2+oUfiXEz8LT6aeq5wleteUXt18nO1Hr08q2pV9ihUrk/ESe5QX1UuaiJRZKuqOf77yPi7CsYTfZP0mb/wBkvmayCf7lAxPEXOGUeFo2G/cqbbHwy48F3zIPjsWIyNMz8R+wSlNt0GVnvjsrqujHPU7575l3CvDKgJAGUgWuJG/XdEe8FxLREmR0uobMU4ckR2NcRGnZBKLZ0MOvxxjVHT1MaKc0c7Ic4EudMTFs0SWtncJXj/AnU2Z3VadV7iGj3bmwwDXMDeDNuxlc2iZTGiOMVFGDWaqeZW1x4/uE/Bn9dL/z/ssS+cLFZg92H9J0x9phkDoOfQsgBs7uBG1tEvW43nvlPSSPoFAi6LTpk7IXFM2fvjVJUpfoh841xEF289e3ZMDGPNmm/QCVLZg3vOVonc7QOZVhrBSZAuTEk6mNhyCGUUHpI6vPJ5Hkaj8v/B7Ra+o7LJd+ozoPNdRxHECqCCxgFjpJB0ts21oXGsxzg3KCRcuJbAJMQ2emtlvT4zULg10GTsIMqU0uDsYdRp1O8ybrpln8FQH5Z6637EoeWkQWlktvliG5XGPFpyGiUNYudG2gnl1VjhvD2VWOPvAHgiGkEyIuSdtYSbmnSOr7ennHiJztbh7NII7G/wCyWdgWa39Vcr0oJB1FigYijHI9iCPUK1la4Zlz+m4u6I34Vo29V57oclQNNaimmbzC9El0ie6gs8TR4fWP3VD3S99wr3oF6F/ykJ8kyb91qqmNY0CDrsBqpoTEcfPh2Tq7NYXsLcNW4pq2BHE2Dyo1OkjUqKap0+h6lA5G7Do75ZpRw3RHfRt80RjgFuazSlbm2diODFGFHv4Wkb5G36LFp79Yi3MV+yYfAjh8LJVSjw/QkZRrMfRdNgOGU2DwtvuSZJUnilf/AHHDYGB2CKU6XB530vRw1WfbN8LlgIAENENFzzPU81JxlYEy6coO2sSnsXVytjc3P88kvxThlRmHp1nABlUkMuS7w3lzYsCLhBBNvk9Jrs2PFD24ceEJ4jHMIAa3KBtqSf1OO5Kn1HSvXNTOC4e6pGwmJ/n81Tujz2bLJr6mNcPrOLCYzQQJ0tuZOwT2DqVHvy0Wuc7cDl1cDHzWuPwxFItaIDRkb6tDj52HqleB8YqYcwAHUw6XtPW1jzt6hBtiysPqmfGqjIr4TA4mrmysaCDDszwCD2SnDcI+sKpNTIWOygZc2Zw1mDYdV0+Hc5hfVYfBVAc0jWDv3XNsxHucRWF4fle2Nyfi16lKapOlyHL1TUz5lI9fwys0A+F/MAwR0vr5JVtUTBEHSOqqP4o46N05/wBlB49i3vqeIRDRp1uZ5ocalL/kqHaf1bIpU3Y5UrNFyQElieKWhg/7H7KZC2a1OWKKNOX1HNkW2PCPCSbmSeq2axFZTRm0UbZmhgcuwLGpkUxNgY2Gq3p0U7g6bM3jJA6aoJSOjh0vPIBlIRcGflCoYfFFrcsNjtc9+aJjX0rBjNN5ue6Se6xQW7OgscYJsZfiQT4aVNpjUzYDfW390i+g6MxiTcxoPJTq2LMwLRqeZ6qpwniDfhqeSZXBx4avHkytS48C2boViddRbK8VUarfk+g06A5KHxjgNV9ZzqbQWOg6gZdjPndX6LOZTpHhJAn7dShhyzyGk1eTTz3QOZ4b7IsLy7E1GuaLNa2QHdXHUdhyXTvw1GsxwNIZTP8AyNF9pA2HIr2iwDxHXmvMTioBM2j5J9pcB5NRPLLdJ8kh3srgqZze6a8wbPcS3n8JKlPoABzgxrWtLiGNECTYNb6gJfiPEfeVA4khrTLRuBuTzTNXGOe2M2Z8tay5APwhpj/xVN8C97kuxLGsc4tpGPBTax0CAXmXOM7+J3yC5/G4cBrrnMS0iIiBMl246Dqun4vlbUqBmzspJNzEsk77HTRc9i48o+emqRFu7AV3Za9kKk0n0yZyERrYOE5fUH1QOM4T/cpu2zGm7pm0J/7W8017H0XNpvqx4XPjqcoj6lPcWph1KqTDRlcZ5Rceeicg1P4Oa4pjBQBYZ95Fhync/soF3+JxLidSdZQ6rn1XlziS5xkk7ko+E5K2bdFGCyV5NPdLdlNM+7Wwal7jvx0qQNlNGFNbMamKVOfSfJLlI3YsCBBi8LkZ7UByqLG5I7VweGpCHVrCL/VauC3wLAarQ+7RcjmBsmJHP1Gd44NlWn7KCo3MKgY4hpgiRcXM7JPGeztSlcjMJ1Gkc12VKoA6IkHaEvjmvJgTH25JqXB46Gpam21ZwRe7kfRYusPDX/oPosQ0/Bu/eP8A1OvwbQTNyB0j+FNRlEc7/wCUaqABAAg7BS+KcTZSYXPMR69h1UTrhGBLwHq1QASTAHouG9q/asOJp0TInxO2MbBSuP8AtK+u4tYXNp8tz1P7Ln5VpUOjjKDMW5xV3BYqAATdoOUgX1n5bLncERKvUWWUqxU1R7jKznS6bbmZ15wEXgXDmYjNmeQGmMrbEiOuyHhmgvLSJDmkdiLg/JDOHfSzvaS0BzRItqCfslqk6BUjtqL2tAYBAaAGgaW0HZTfaitOGqxyE9szQobOOVWATlcNNI+YRuI8WbVpuaWFoywINiQQZPNMRai7tHLUaJOxTtDCblG4aQ18PtAIt95+62xbpdbyQyYbm07RrXGW387d0IG6JUpOkNmdz0JvdbDCubtNkB6DRepxnUcrp+fJsxqboV3NDgIhwg22SBrRY27orayXKLZ6LFqMTXDDuYl67Y6rarjmAGXCeQ1SdTEg6SrhB/IrVa3BHjcj16yhSOYEmFrT6p2iByRt0eW1+v8Ad+iHRe4Ji87JHxMJDh0G6otxIq6W7arksOfdVPeCcptUaN27+a6DBOa13gMtddh6JkZ88HCyxrlFcYl3X0XiI2oeixaLM+4lcV9vdsPThkausSuH4nxGpWM1HF30HZaVKmwQHUXH8pSUzpRfkDBXmVU6GGIFwt/chDuRby0TaEg6Lo8E+RdIfhwt2AhWmKySUhl7oe0jYj6pni8BpIMth0XtIIIMdg6/VRMW9ycpOL2Q/XcdkuXkuEA3D3te0tPX1RBhpAF7adCpgououi5abg8weS6Xh9YPAMARYj+aqTXFoCbrohYkEPLiSS7xEnmbk90VjA6ADc/FygC/yCqcUwgMQDqZ7bFDwTMoJN5t6alKcyt/BqBFvoh4rDyefMzZPU2EgmI20XrqfLv8lFIBMi4vCDKdRAuoE9Suq4+9raQv4naj9+Q1XNNbv2PktEeDZik4xPGjsmqLTOn+FpTb0TeHHPf5KPkGTsJTaN9Eei2D0TNOgwAEgyDcamOw0Tpx9CC2C07EiZ7m5CFxEuQsG2A/nZEwWdkgNdGrDBgHWOib4a9k5qgcRtlIE93QbeStUsfTmKVGY/U5zus8lUIJ/ILaolf6q/k3zn91ioPoAkk02XM/CN1i0bPxK9tELD8DA1VSjwymBomasFFpRCuKQhzbJ1bhrdlKxvDSLgLon1Wtu5wHcpTFcRpxFyDo4XCGcYki5HKkXhDe6FUxVDNeneedr8rqNUpVJ8TXDuEja/JoirHcPTBF0Si2XQ3mjUcOcsdFvRwsEHfVW0wVPa7GH4UVGC0uacvkdvIrSnhy27bFHwuJNGoTGZrpgHYnfy5LbE1PCXNF5u3lO6iSa2sk03yugVTEEgg6wBpuiso6WBAt0U/CPLDneC5pcPXaZ2lWRjBl/wCOb2Ehseiz7OeCODQMUtIA5LciG89bN387JilQaW5nOjoChV3AAgJsMbXZaVHM8ZwjiQA3wgn4nAkk9IU2lhgTBseohXcdMdJ+al4hk6/yU1D4ys9NItgTI9Uzg6TXWNjBg9lKqYjJ4RBO5Gs/dU8HxGiBlrAlx/MDAH91GiSiw7aZuLT3+6IaPgcIBcbC/I6jqvXPZPgcCCJmfryTmHgagXiCTbugcWKaYDB4kU3Na8EtIkgGM3Se6c41jm04fTBpy0ENLsxmOeqUx2PwjPC55quFx7vRp0iTvP1XJ43GuqPzHnYTKNRpUMhjvllB3tFWk+L5LFGWJu9j9qO+ZiHc01h6pO57AJHhLDUZnINzba3PqqWHLgAcpP2SG2jl7a7J9alJ0/zutXULdFTGGJ2N15Uw0c0O1/JakySynEFEdoRsdRsmnYeTy6odVh2V1RdilOvHhdcaNO8cjzTTGnyS1WjY2/m6JRqlo5xurUipJtcB8TRlsendP8LwAy+My4gSL7cyhcIBqPc42aG26l1v53VLiFX3bCW3dHhHXml5HzwMimltJPHmAs9206HMYjUaCdks3KWgm0iSeRi/eClsJii5xDzczfqZJ+684u8tohrASXDKOjYkn0+quHY3wguC4hTIaDUEnaw9U5UxAGm+hHNcW0/DYWsbXRAXNMgmxnpry3T9yGOC7L9SLgkE6qTjIHhzCdI3S3vHahxE8llKhnzRMi5OqouKSJ+KZDyP4URtKT3XuPYZBPZOcLYIc935R5GVdjJME6o67ZIbykxay0xdV7zLnHoNgitavXAKWL3ck2EzhsC5yNh6GZwXT8NwgA06pGXLt67C3HOf6M5Yu5GFb09Firfk8Cvd/Ea4FxDDvY1lQNpuEzy6Qea6J2BaNXN75gvnxbe6azDLBCfGarlGRyTZ0PEKtFoJNZg2PiaoVX2jw4m4dyiP3XPcW4bmlwHyXPNpOnKBdR0zRjxQkrOxqe09IEwLTaJn0iPNAd7W0rwypP8A1jv3UCnwl5+IhvzlbDhAgy++1lXHkcsWP5LTfaSjEFlSZ2ymepJ0W3+rUyJAAHUyflZQXcJcPhcD3t6JSrSc2Q4KcMntw/lZ9X9mmB+H97UeGtgm8AADd3KRdSMXiBUcXg2nwf0jRK8JxLXUWNBbAABsRmdAkmdTeF7iMLBlh12t/D2UcY9gSirFcaIcKsQ3UgbH9kPhtcGcx0vflOibylzQHgBpsS3TzGxUOufd1OYHzHNBVErignFqTc2ZogHZJ4l3hDuVimuO1mtyAGSfF5FTzUBaWnpHdFTGQT28itWuVS4TxBwpPZZrSZc/eI+FSStmuc6GN0nTmeZRjNqaLPEXMfSJZ0jodwlMI/wlswDf0TOGwmVpBM3uOfZMsojYAW2QOSQmc10KZgEKlTdUMNEqxSwbTJcARv17KrhsKG3p0wOSv4FPKkuBThXBXWJV+phPd0yQJOw7pajUeDcEKlinnKI7qQhFu2I92TZIyVev881iaNV/JYn0iuQL8IDfRCNEhOU1lfRZxYkQCIhTX0YtEdU7WKGNVT6HQ+lAKWEmSVq7DQqzWjLolKw8Q/nNLaL3sn+5PKy1dRBEESFWI8JSrmhVQW5kGthjTcH0yYBkj6x5K0zFB9IEGSTfpc2+iWraJLgp8R/qTe0Ou1yXaVTwzukOMUc7Q5rRI1/xyVGqNEpjT/tO7FDFgxk00ctUoOdJAktEnoButaTt91X4ePDU/oCij4j3P1Kaa30eOCrcCwvhLzzgeSk4jVdF7Pf8XmVUnwLyv6A7aM6KhTwAbefLcLakPCjgpJiZMx9Oo5pp0wACQSfzHoOQTPCcRUpAZrjaUd+i9yg0nyOSKE3ZN1qjpOF4inVsQJK343g4pPLIDgJHkuM4fUIcIJF+as8Vquy/EfUrWmtvQDirIg43zj1XiUDRyC9S7DpH/9k=' },
    { id: 2, name: 'White Lilies', price: '₹35', tag: 'Elegant', img: 'data:image/jpeg;base64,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' },
    { id: 3, name: 'Sunflower Sunshine', price: '₹19', tag: 'Bright', img: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=500&auto=format&fit=crop&q=60' },
    { id: 4, name: 'Pink Tulips Bloom', price: '₹45', tag: 'Fresh', img: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500&auto=format&fit=crop&q=60' },
    { id: 5, name: 'Purple Orchid Exotic', price: '₹50', tag: 'Rare', img: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=500&auto=format&fit=crop&q=60' },
    { id: 6, name: 'Mixed Blossom Bouquet', price: '₹65', tag: 'Luxury', img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=500&auto=format&fit=crop&q=60' },
  ];

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="app-container">
      
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            Flora<span className="logo-highlight">Bliss</span>
          </div>
          
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="nav-actions">
            {/* Heart Icon SVG */}
            <button className="icon-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              {favorites.length > 0 && <span className="badge fav-badge">{favorites.length}</span>}
            </button>
            
            {/* Shopping Cart Icon SVG */}
            <button className="icon-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              {cartCount > 0 && <span className="badge cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-text">
          <span className="hero-tag">Fresh Flowers Daily</span>
          <h1 className="hero-title">
            Make Someone’s Day Extra <span className="italic-text">Special</span>
          </h1>
          <p className="hero-desc">
            Handcrafted luxury bouquets designed to deliver happiness. Sourced directly from local farms, fresh to your doorstep.
          </p>
          <a href="#shop" className="hero-btn">Explore Collection</a>
        </div>
        
        <div className="hero-image-container">
          <div className="hero-bg-blur"></div>
          <img 
            src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&auto=format&fit=crop&q=80" 
            alt="Hero Bouquet" 
            className="hero-img"
          />
        </div>
      </section>

      {/* SHOP SECTION */}
      <section id="shop" className="shop-section">
        <div className="section-header">
          <h2>Our Best Sellers</h2>
          <div className="title-line"></div>
          <p>Choose from our curated premium collections for any special occasion.</p>
        </div>

        <div className="flower-grid">
          {flowers.map((flower) => (
            <div key={flower.id} className="flower-card">
              <div className="card-image-wrapper">
                <img src={flower.img} alt={flower.name} className="card-img" />
                <span className="card-tag">{flower.tag}</span>
                <button 
                  onClick={() => toggleFavorite(flower.id)}
                  className={`fav-card-btn ${favorites.includes(flower.id) ? 'active' : ''}`}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill={favorites.includes(flower.id) ? "#ef4444" : "none"} 
                    stroke={favorites.includes(flower.id) ? "#ef4444" : "currentColor"} 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                  </svg>
                </button>
              </div>
              
              <div className="card-details">
                <h3>{flower.name}</h3>
                <div className="card-footer">
                  <span className="price">{flower.price}</span>
                  <button onClick={() => setCartCount(cartCount + 1)} className="add-to-cart-btn">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <h3>FloraBliss</h3>
            <p>We deliver fresh flowers and bespoke floral arrangements all over the city. Transforming regular moments into unforgettable memories.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#shop">Shop Flowers</a>
          </div>
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              123 Flower Street, Green City
            </p>
            <p>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +1 234 567 890
            </p>
            <p>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              hello@florabliss.com
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} FloraBliss. All rights reserved.
        </div>
      </footer>

    </div>
  );
}