const embeddedWeaponImages = {"sword":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAAqklEQVR4nGNgGAUDDBiJVSiqoPcfXez1g0tE68cFWEhRfG6aA5xtlHWAUrtJdwA6wBYquACu0II7gBTDGBgYGOau28hgoa5AtHptbf3/2ByCEgJ1LhKkuIEkMHfdRgYGBgaG5CB/FIdQFAUnbj6g2CFkO2Djtr1Eq/X3coazk4P8GRgYcIRA054XeA0KCNIg3oVoAN1iGCCpHKAkGxLMBeQAahREA14SjgIAIzU77PLH7dAAAAAASUVORK5CYII=","hammer":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAApklEQVR4nGNgGGDASAtDRRX0/hNS8/rBJUYGBgYGpoGwHFkdVUMAZmhRXRODj7stTnVbdh5m6GuqY2BgoEEIkApYaGXwlp2HUfiXL13G7wBi447aACUE+sKU4Wxbc3Wcmg6fvIlVvGjVXcocQIwl1AaDKxGSE4RUcwCsZKIEkJOQaZYN0YGuni4Kf/eG1QwMDDSoC0gJhdcPLjFSPRESG5XUiHKqAABK1S6Qydp9mgAAAABJRU5ErkJggg==","daggers":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAAg0lEQVR4nGNgGGDASKxCUQW9/zD26weXiNZHtAOQLcAGzs7xZGBgYGAwTtlOlkW4HM2CzKlzkSBo0OKDBxksJQRIsvz4iw8Msfb2/7E5hAW7FsIGkgoWHzwIY/6PtbdngDmGLAeQA5AtRRYf8DQw4LlgwMGAh8CAp4HRcmC0HBjwXAAAwVxaeUxs4boAAAAASUVORK5CYII=","spear":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA40lEQVR4nGNgGAU0AqIKev+JUcc00I6giQNEFfT+n792Ec7G5xCqOuDq5uL/VzcXwy07f+0iA7JDsOlhITauiAUOubsxxM5fu8hgqKUPd8TrB5cY4Q5gYGBg6AqXZ2BgYGAw1FWkiiMW78TuCAYGBrhDYI5gQVF0+T5FFpetfAhnX3n8CqsaJIf8Z2Cgcho4MNmVoBpDLX0GQy19htcPLjG+fnCJkZGaaeDAZFd4GkCPhlh3hONQ0gAyh3Lg+h/ZEeiWU9cuPEBUQe//jpsv/8PKAGrnNKIdMSAWIztgwCwnBQAAa89etesynoIAAAAASUVORK5CYII=","scythe":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA1klEQVR4nGNkoDIQVdD7j0vu9YNLjNS2D8Pyl1//48TYHEc1F4kq6P1vnjwTr5pAJwsGHW19BgYGRGgwUcsBxID1+04wXLl6kYGBARFVLNS2pDY3Has4LHRgjoCFBFWjgIEBd0JDjyJYdFA1CvClclxyjDDXUdMhuByAHAqwEICnga5weQYGBgYGQ11Fqlh4/vJ9OLts5UMUOZjlrx9cYsRIhMga6QHomg2xlRPwEEAPJloCWPDDHUDzMpoBkdDRywmaW4zuAAYG+ngYw3J6ZHW8DsAlBwA9cm3ox8X1vAAAAABJRU5ErkJggg==","katana":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA70lEQVR4nO2UMQ6CQBBFP4l3wNh5ARJ7Oxtj5wksrPQIHsDeRq9CZWWtiHYWNmBirKnHis2yjC4iYEzmdYQlb/5fdgFBEIQf4zQlcrseNeXKid2uR3FCFCdEfhCRH0SUDlRLA3ra/fkIADhdYvV+Mh7hfg2dygdIxamUEwNQ8kID3Py5StMZrnPrbWnfyQGgZRvgFba0ppiTAwW3QG+hN9tBF5eR6lgbWE0HmeNTlTiFXWRKl9sHDpu+eg7bC1ZcVKqjGjClNsqk5VAfcqlN9Ba4E1GGzD/ASetGpeDuaq5a273wKZkGvtlLQRCEv+UJszh8nfPxQa8AAAAASUVORK5CYII=","gauntlets":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAl0lEQVR4nGNgGAWjYIABIyEF4op6/ymx4OX9S3jtwCtJiuUL129j0FWVxip3+fZTBg8DGax2sRCyvMRZnVg3MFy+/ZRotXgd8GxHFobPl655TbLhxAAmmpg66oCh5ACc2ZCcXIAMevbeROHjKg+oVg7gA/gKI7xRQKgUo9TyUcDAMFoZjVZGg6AkHHXAgDtgtDIarYxGAQAqJErLWGIDZAAAAABJRU5ErkJggg==","bloodblade":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABSElEQVR4nO2WPW7CQBBGv0VcIEUUIRCRSA0NLRI1Tp+UpOUCOQPKBWiTlgOYGokbuLcEwooQRY4A1djj2R8sWFtI8WuwWOz3zeywMlBT85/ptfsnVZXI9H2cRKpRttgk34yD9Lq0Dkgxl47WIeIkUgDQrFLc+pzi5fU993uvAbhcijlUvbcARcS/Xz8YrUPt3ptngOQuMYBUzqsHHB1YTj7Sqt5W31pQKZZtlmIbzg7YQvTa/ZNJTFKTWFZOFJ4BV8XXiAnjIh+q+WCYPfzhySqW8ktiQuuA7djk2MRFpZzcvsrFWdDFItxpXfAhJqwzMAu62ec+v+ZDbA1AYs62c8Tz/hEAsPk7eBETDSBrv0kOAItw58unoXgAGUKK+SyYDqdr0N4HSFpm1Rznv4D2mtbiJFKXjuiboDcYU5gi54O3EJWIamruhTMZmZ6aTQ4A0QAAAABJRU5ErkJggg==","battleaxe":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABUElEQVR4nO2WMU7DMBSG/0QM3CBWJVRF7picoZW4AIgFMXCGDqwwwAWYGTtUXRBXoGcIIxFiqZJTPIbIUeLasl1eQIL8U2Il/j47eXkBxvynJDInfSz6DWhdFi2XXcAEVFmtN5hPKkwXy1aERcAGXa03vfP5pGqPp4sl6rKIjjgE6rKIEpmTDtSz3YmeBADEHAIq11eX3td+vj7yCqgXyyWx3YneOesOdN9unyQyJ1YBlZBHwSYg0oyebs7o4VwGSbAIiDSj+4sZAOD2pQy691tl2AXrsZWkXoYHCdjAIas/6ENkA989vzcHcVMErtUrOODZC5xgABSbp1Iy3a0/Pjn1a0Y+YD3Vx1tk6g3dRuTVDU1wF1gfc7ViowAH2JRE5mT6UrYDodvtC3bFWgVDg/cEmoln9FNgld6kIs2MfzZDwfcEdIkhwdbYdmHMmD+bL1WKmjSPomtFAAAAAElFTkSuQmCC","frostfang":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABeklEQVR4nO2VIUzDQBSG/xIkvg6zBEGqB4gaMkGKJXgEEjeBQCLnkBN4MguZmqnY5psJEgyuGvwhyLu8Xt/drtt1FfAnFXdN8/3vf713wL86VJykKuoCytd7u4bfvLzpdVnk0c4MmHDSfldgUqsJcPjd0YHe54ZaMyDBuYmyyCOgpRbcr76UCQSAp/dvAMDzdab3ghqwRU5gScEMENxWNYlXH8yABHdVTf33MjCeLtXtxYl1Ykr9tsHN6gHAOYrH06Uem6YJ38hNOK8ecCTA4aaaRG4Dk7wTAICH4RAhqt7YAABkg/5asC/caYCuzcfRqPYuG/S3qppLHMX8zn6d1C+SUHCrAdLZ6bloove5CgIHhBZQ9QTnuryqnuOPw+PK2W4KB4xjGCepksAAMF/MagYoiU3AJP2hDT5fzCpr86d0TUkfVf4BE2augd9ZwOUaWI0MUIwEleCSgiZAInhZ5JHUX4JuC68pTlJFj+19UKDLROsgl4HO4H9SP+bR0TwFge2gAAAAAElFTkSuQmCC","warstaff":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABVElEQVR4nGNgGAUjBSzedew/NnEmelqOzRGM9LAYHcS6WcHtpWkIIFuEDJAdRjMHKChq/ldQ1Pxfm56MVx1NHKCgqIkS9LyXpmGogYUCVdMAusUTso3h7M96WVj1UMUB6BYjW25kbsHAwMDAcO7kCayOoNgBuHyNbDEyQHZErJsVI9kOwBfcRuYWGBYXTD0LZzfPnAvPIWQ5gFRfwyx/cP86hn0kOYASX2OznCQHkOJrYiwm2gHUDG6SHEAoa5ET3EQ7gNa+xukAmMXVk6YxtOZlUSWREe0AZMthQPTmXJr4GsUB2CyGAXeBqzTxNYoDGBiw+x4GRG/OpYnFKA7Y0BPzn4GBgeG1Ova6uzUvi+oWoziAGEek+jrSpPmG0SCBBTm9ANwBASVLGBkYIHENC3JkMHvzfqwNTEoBRrAqKGr+f3D/OiOyhbQKfoKAVr4eBYMKAAAGeMMd3LXPbAAAAABJRU5ErkJggg==","pistol":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAArUlEQVR4nGNgGAUDDBjRBUQV9P7TyrLXDy5h2MeCTeGEmbMYrA3UqWr50Qs3GQrS0/6jOwKrA2AaaAFgIQxzCBNNbCEB4AwBYsCWzdtJUu/iE8iwZ8t6wg4oSE8j2kBKAVEh4OLiilUc3TdUcQB6KsWVLffs2Y01W1HsAHTLXVxcGaIT4uBiSxcsotRO4h2Ay1Jq+Z6BgUA2xBX31AQ4HUDruIcBnAbhqxOo6QAAWDg+FKCFrowAAAAASUVORK5CYII=","shotgun":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAAuklEQVR4nGNgGAUDDBjJ0SSqoPefUotfP7jESLIDZq/b+9/D1oBSuxkYGBgYjEwdGV4/uMTIQqpvdhy+QBUHMDBAQpKFgYGBocNDisHEWB6nwjNnHzIwMDAw/KOa1QjARAMzSQIsMAbMl8QCjn19DDZ2egxHDl1iYGBgwMn+4VSE3wGQ1ChFVDqoKiqEs/t8ZIlyKLIebICiKID5Eh+bEGAhrAQVwPJv7BTiLcEHGBkYiCtYYBaPgmEHAODsOl5uS/aqAAAAAElFTkSuQmCC","fireball":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA60lEQVR4nL2VMQ7CMAwADWLoP/hD1YWhSx4QdeN93SoewMLAgvgD/2ALA7LkOHZiQ8FbpMR3sVMXYMWY+yF5z2x+CT/eb8386oa5H5IlAYfHkOB0Lo9puaoAfispCe6Joaw+F5HOuwSk4OBuGuG5XFQZLtEssSYh3bibxmzNRWhFUKT6BqxgCc4DZbiE2tOvwPtDvn5cRYlMwAtW4QYBKrFKCwoRRQAlaBvMg0gSojK1NyDdHODdgp1VQApMFkMqXrz2OVI4AMDWAmrNA2ny1WYBDXcF+CBBOVoNCaTlMA2iT/4JGvAv4fktvwAtnopNo00OBAAAAABJRU5ErkJggg==","bow":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAABG0lEQVR4nGNkIAGIKuj9h7FfP7jESIpeXIAkQ24+ufffxiYAqxy5DmIiVcPWCn2GrRX6GOLIoUMKIDkE1GWUGBkYGBhOzYhFsdC74yIDAwPpIUFyCMCAWcZiRrOMxXDLYKGCKySuv7uPVRzugOI17WQFIaWOQAmB4jXt/2EOIcVB2ByBC6A7Aq5x7e41/xkYGBiOfbyNosGKX5VYd+AFWsbGGGKaQoqMKCFAK8txgevv7v9nwWZ5b0glIwMDA0MvmgbkXIAOkHOFd8dFjNyAHvSaQoqMDAxIaQBuKZQmBaBbTgjALGdgoKAcwGc5trLg+rv7/5EthgEWdAFiAakFETbLyXIAzGJsQU1OfUCyA3DFMbmVEUmaaFEdAwDZgYnL/tuoIAAAAABJRU5ErkJggg==","sniper":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA4UlEQVR4nGNkIAKk1vb+D4yJIUYpw/olSxhmNxczEqWYgYGBhViF65csIVYpSYCJJqbSCqTW9v5Pre39T6w4MYDoKBBV0PuPjY1LzesHl4hKB0Qpapq56r+XtxMxShkYGBgYtm3dxzC5vYUoR7Dg8g02Q0kFxJjNwsDAwJDlrIRTwbS990i2mIGBgWHRls0E1cT5+A58LiA6EZIK4nx8qeeAye0tJFlObA5gYGBgYMSWUJANCEqtgMsf3r2N6g5gwacBVyomxQJCgIlUw6hpOQMDnrqA2PKBUoDTN4TSBrUAAOoiT/gvnehAAAAAAElFTkSuQmCC","shuriken":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABZklEQVR4nNWXzY3DIBCFJyv3wGUvNIC2jJVvrsBlRFtBlDJcgW+Wy7DSQC6+pApyiMYhZIafgSTad7IR4n08zIAB/rOUNrZ0jK8aIB+R0sbOy2pLU/h4AsUAwzgVfQsiAKWNHcZJ6kkDlMyiJIUGHy7n044a5HI+7dz3GluPBECzeVlt37UiQ6WN9YFjeupMra8LBHCLnFLftU+JcUJYsrP0I/NBQ0JQljYGcTwetuf9/i8ZYhgn+P353nyDcXEQrjkFEZJrDpBQB/wZUeah9pB5FADXKWdtKfVdy44RBMAtWFL10JjbHSwAZ86tNdUeM2cBYjP3zaTmAMwumJe1SrkVJVDLHOCeYKicP5D550Bo0FxxZXpryDl0akI0aJ5yiIQgU2rFME7Qd+2DV9bR6ULETsyYEKKJdUxR6pZzhaln3wlzLxwvGUdpY93/grffimulACD4CFHurEuAxD8mNVMQq8YV/QqqCcX1UU+lhwAAAABJRU5ErkJggg==","icewand":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABGElEQVR4nO2WPQ6CQBBGPwxXMBI7L2Bib0Jio0dRS0oPQalew05LEnujjaWdgVNgNWQYlh/NjkTDl9CsE95jhl0EunT55wxG47Supte2hJoAB1dJqHbA35+MQuoCBAt8ryAhRdQ6QGApwQUBwLENppsf7tfcehjFAIBoOc/WksfNsdKB53Gd0lVXK0didQST1bkAoQS+Z5RweVGTg6NJOEyu0yiMAptZ/2No1dNTJBxQ2gUSFEaxEa4mwCXKwJTcNvz0HbjspgCajYFC21H9Y1QXKwcR3/9NusAPI7e06o0MF9vsQerGKE9CKwI8yePmmCQ4mOoAxXeAA8vgagIcIFvOfwMUvoYUOQYJ/kpMf0C+LtAavMvP5AXLhXo9LpDkhQAAAABJRU5ErkJggg==","poisonstaff":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABHElEQVR4nO2WMQrCQBBFf8QriCA2XkCwt7KSdPa2KRS9gOcQLdLapwu2gr3gAUwjgqeI1YRx3Lgx7BiUfEizDnkvM9mNQJ06/5x2r5/aahpVS6gJcPA7CdUOTNddo5C6AMECf/IiIUXUOkBgKcEFAcBzDaabHy7Lp/UwjgAAu8U1W7snZ89JB277eUqXrVaOxOkIBrPjC4QS+BOjRJMXFTk4ioTD5DqNwiiwGrVKQ989PUXCAaVdIEFhHBnhagJcIg9MedqGZd+B03YIoNgYKLQd1T9Gtjg5iPj+L9IFfhg1c6s+SGe8yR7ENkZ5EjoR4LknZ88kwcFUByi+AxyYB1cT4ADZcv4boPA1pMgxSPBXYvoD8nWByuB1fiYPCat4Q53GZ4gAAAAASUVORK5CYII=","acidflask":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABAElEQVR4nGNgGOmAkViF4kq6/0kx+OW9y0SZzUKKoZMKHYlSl9e/n2gzmUhxAC3AgDtgwNMA0Q5AdoSsmRxW+cenHpFkOQPDIIiCUQdQ1QGwtEFKgiXaAYQSILmA6lFAaigQ5QBa+Z5oB5AKSAkFgg6gpe+JcgA+EFXNjFOO2FDAW2Ri8z0+S5e1/kXhE1M0E+WA8o2K+JThdQwhR+BskKD7PkZ5IVxuyd14gg6IqmbGCBFsgOZFMaG0gNUByL7HF+eEADF66VIZ4QsFohulxMQ7NkAoLWANAViKfXzqEVEJCR9Y1voXb04gKgrIdQQx+ogqB6gBcJUDA94iGgUDDgBCU17FUiL41AAAAABJRU5ErkJggg==","runemine":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABQUlEQVR4nO1WuxIBUQw9jH+g1lPozWg0Gh9C4VMUfIhGozGjV9Cr+YpVxWTv5nUto7CnsTuSnJPk3k2ABv+OlmfQ7Q+KOgSP29XkaH+TPBJDVccdx9PZW+Snw/71rFWi4wWRyLfzu2i72PUqvlyEBFEVZZ+Sa8SeEBIhVaFyBrSecfLh8ozh8lx6pndLqBS7rRnw7FNyALhsRqVf/l/qw2OlIsRbECUn5IpwBUjQyD0RHkwBlIFHzkWQDfl4B9e9hjw4R2uyLr0Xx1XJNlqFUAu8zOv4hATk9DTXJ/sQfto2fAYoMJWW9/xdcsCpAH1So/3k5OSTfpazBHCk1ytCHoErgGegidDIvexVAekItUREybWxXBmP1iJSdxwD1ZFs7gOSCEuIVHJvK/r5SmZurJ9YSi1ywLkF3kpdl7xBAwB4AoU8s/exNbT0AAAAAElFTkSuQmCC","dualpistols":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA4UlEQVR4nGNgGAUDDBhxSUgo6v6npkUv7l/GahcLrS0mBFAcgGx5cVc/ikILd2eiDT2xcy8Kv7esEL8D6O1rDAcQA9B9RSqQUNT9jy0dMFFkKhUA3EX0iAZsIYA1CqxcvFH4x/ZspZGTSEgDDAy48zIlYMDTANEOoIXvGRjQimJ8CZFWDiAqDby4f5mRVnUDUVFAyyyKN1hpWTfAQgBrFNCzbiCpHEAG1KobBrwcoFuLCBt4cf8yI1FRQMu6gew0wMBAncJpwNMA2Q6gVtFMdEFEKweQFQLUrJgGPA2MggEHAPNkUVxqUcIbAAAAAElFTkSuQmCC","arcwand":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABRUlEQVR4nO2VPW7CQBCFn6OII7izhESN6EMZJRXiFkikSeOKymUqCmhAyi0iF8iIlgukpqLLEdKYwgzY493x365TxK+x1rv2+97seA10sqyX53kszT+0YS5BWAMg0+izlxm3ApAx93xEu4UWwloFKDkfcwjjABkDz0+u56V2jVEAvu9c6fu01hhAzpynv445nBEAMbnn32HoCmB/2DrGAOhlr7NfeeF5mVvz2NTcHQzVhwwrPW9EUqMKkPnb+weephMArAqpkufmmgKkzbWi1Cw9bRkAOKiodMlV5sevEEDSkLqeqA1QlHqzXmDUH4uGXKUAilKT+c/p2wGSz1IyrQRQJjWAm3lViQ+VMa9rLAIUlbxpahGgjdRKgKqNZhTAdqMVAgBAsAqVZ7qN1EoADmEztVbuYBgHqzDW/uHagvgz807/UhdnuKfumrh6PgAAAABJRU5ErkJggg==","tribow":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABC0lEQVR4nGNgGOmAkRLNl+88/P97fzucb5Q6g2TzWChxADo4NzvjP6mOYaKmA9Adg+wgujsA2SH45ClOA7oq8nAz8FmGK0qo6gBkgM0xRqkzGJ9/+/9fkosRrodmUYDNxzBHPf/2H+44DEU7zt0kmHAoAfoaaih8qmZDUgByNJANLt95SHRowbLl82//UbInzbMhOni+NBOFTzcHoCdKWCjQPQQko6ej8OnuAHRHDHg2HJAQYGCAJEaKsyIp2ZCBAZLwYNlwwBLhgGVD9MoJli1HRjZE9/2gyoYDXhsOeIuIZs1ybJYzMGC2Ayh2ADFNb3x9BJrnAkIdFJolQmJ7RhQ5ALlfSIqlgwoAAIIJig7R9hKSAAAAAElFTkSuQmCC","emberlauncher":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAv0lEQVR4nGNgGAWjYBQMMGAkRpGCisF/alj24M4FDPvwOoAaFm/s8MYppx/SyshCK4uJBSgOmBDuQzeLGRggHmWBMXApyjf5TpbhE89wEqUOaxRgBWGxhNWsWky0caQ7gAzDiQFMNDGVBEAwBIiNS3LBgIfAgDsAtRw4+4TqFjiG6hN2ALYyml6lIc66gFgHYHM8KWDA0wBFDqDU9xQ5gBqW43QAPatjskKAWr4n2wHUBCQ7gJq+HwWjgIGBgQEA27MtI8ZSOnkAAAAASUVORK5CYII=","blink":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAyUlEQVR4nO2XsQ3DMAwE5SCte0+RNTJnxsgAXsBTqNcAdGUgMMCY+n+FTb61iD9SNAmV8pdQrZr1xtwyzWUArZptbyxWVgFUNACTPQ3AmlMAZ/PHs5R5maafACgyhwGU5hCAWveew1fZR4bRuU/CTcOW3mvS0BWMMg8BqJuuG4DV1Xz4CjCy9Ifcj9H16gFGJ6P7G0aCPciesSzbBYg5BaCSFADZiDKA1HWMmsMAn2LMaQDWnAZIUatm68sMfYhIANLMD4A08xHaAYaceey3XGQCAAAAAElFTkSuQmCC","overdrive":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAtElEQVR4nO2XwRGAMAgEY/6WYZFWYJGWYQH6DgQ5FMgn99SbY+cywbGUqSmi/bxuT5+m2gvVwlGfCYCGSeGozwxwbOuiDbP4zACjICp9kA3BQrQwOhj1SWINaAF0IOqTBFH+OQKtCbEBr2FaExBAJAQMEAVhAuiFS2eM+swA3ivbBBBxG2CAqKsIAUTugdeXGetYbCDrWwDvca/KqVgDmcMZQPbwBmDE8AbAe8V+VvZ/wdRwPeuXylvpNgH7AAAAAElFTkSuQmCC","aegis":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABAUlEQVR4nO2XuRHCMBBFBZGLoRK6gcQ1kEA3VEIxZBCJ2Vn2+HswEPATPMbSe5ZWsj3GP8Xcb+uj0n7TCV52p3B/oQYcer5cX8fHwz4lA11EwRSqhcp4Iuqf1t2iQUbl7UT0bjMyVGSrNeiEW/2pAtXw4dfyEYEJRyTaBTjUk2gVkGBeLbUJZOCiwFwiUodoYUnw2ZbvBfAIWIXFz0WWMCRgFVYFDgtonUampCQgSWSLLi3gJbt1mwLo/Hpwa6pEAbpUNAn+i8ChxzFN9dGMvJiYU2CNRAfcFchKtLySSfGmJAKeCS1DazQy8LCAJpGFj/EDHybpnZDDMvCWVL8Nv54n18CDjRkW+UwAAAAASUVORK5CYII=","dash":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAuUlEQVR4nGNgGAWjYLiBnf8//idFPdNAO4ImDiDFESwwRunDCyQFHbGOcGfkZ8SnhmYhgOyIAXUAIUfgDR5qW4YtOugSAjCAzXFUdwChRIfuCLhiWuQCFzlFnHIwh9I0CvY8uo9TDhYSNE8DhBxB9VyAzRJccu6M/Iw0DQFisiRNQoBQ6YecU6iaC7rlDRhJsZyBgc4F0YCWhLgKKLrUBfhKR5qHwIC2BwhZTlMHEGM5TQCpreJRMAoA839S5uLekgEAAAAASUVORK5CYII=","medkit":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAkElEQVR4nGNgGAWjYIABIy4JcUW9/9S06OX9S1jtwhCktsWEHMKCTdG+YxtpYrmTlT+GGBMyh9a+x2YH1hAgBMoPTMEq3umQQ7JZTISV0BaMOoCoNIArzgmpIyZNDHgIjDpg1AFE5QL01DxaEg4rB5BVG5IT17gASgjgajZRExDVIsLWcqEVGPBG6SgYBQMOAD/vJTaeTFkbAAAAAElFTkSuQmCC","ghost":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA6klEQVR4nO2XzQ2DMAyFTdUdeu4C3YAlmINxmKNLdAMW4MwU7QkpMv55DkZIVd4NxbG/OI6wiZoO6PF8fY/66LICr8tc5Su0iQd+Tx8axn5nF4GBDKXAXLUgIQApsAfiQbgAkeASiAdwC3kNaAP2XooJUHv6iE7LABGWBRUg6/QexB11xKsbeYoIvJiB7Lu3snBqDSBqAHARIvVQUzOXZ6ABNIAQwDD2Yuej2aYClA4tkHINgXABvGDWNwIhtkvar3Nrr5DueF3mDmnfIQCtr0Png9KOr7tXYDWVfE2zDQ8t0ZELtc8Y5f5PP5KLetzDefjWAAAAAElFTkSuQmCC","excalibur":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABHklEQVR4nO2XLRLCMBBGvzDM1PUIXAOLaD2uOE6BYqqYKk6BA4dvBZZr9Ah1VYsKdNpNf5JNMf1UJyLv7SaTJsCSP4SqgqgqCADWc0L1d13mCDYxAEDNBa7L/DsWbGKoMFKAxw5wYC5eBKgqaAiss5ob3my/uMCUyr0I2ERMYEz17faLCdi0XkxgLJyr3lnAFe4kIAF3EhiTIbi1gO2OFxGQhPcK3E9bao9Jw40CGt6U8AEHmPsAV3mSZoO/VRs4wHTgcH13JnlczlPntRcwSTxvL+MkttUbBaZIuMB7BagqaH/cdcabEq5wwHApbe94rvIkzZzhRoGxEtwyiQloCeB3s/Uh0XsUqzBSKoyUfkQkaSYKn5Tmy4Y7rJbY5gNSbLfGv7tXNAAAAABJRU5ErkJggg==","obliterator":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAm0lEQVR4nGNgGAWjYBSMggEGjDBG5e3P/+lpcbsqLyMDAwMDEz0txQZY0AUuTJlHUwsNcpJQ+IMvBGCgoSOP6pY1VEzCEBvwEBhwB+COAizBRQsw+EIAPZvQ3QHogNhygVyHMxJS4Jk/kWARvX1iPkFzcIEBTwN4HUBr3xN0AD0ARQ6g1PcUO4AaAKcDCMU/NXyP1wGjYBTQCwAAeLgdbxuZbpcAAAAASUVORK5CYII=","blackhole":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABJklEQVR4nO1WMRaDIAyFvp6k13B0xdHZC/QMDp6hF3B2lNXRa/QqdMKmMQmItXXgjyH5/wvEoFRGxp+hUwu7enQ41g7VZr7NBZTwHiObDEBxSiS0vsuAJy+NCeZO1kabCCbMvXOeMEYcmyiNUUWjWZ2rJAyJUjFZu3BRRkgDvgCiHSpdmnfc3G+rOvt4fuTjCzv3zmETF0kcJsM4JY7jMTwrA3CrikYvXwAvEydOrfu6rh6d58QmFgPUtuO1kDg2EcO5OgLpxn4DwTvwa5zPgHRu3wDbBdLZ+zXY5xJ8XgznKgH3LzUDpG6AJuFM4P4LYhdwRdxOwHgMj1LCMKJmQcowgnXRswAmw2mYgtA0PP97gDLBkR/6IqJEOBz2JgwZSXkVZ2S8AIaAyMg1O4xWAAAAAElFTkSuQmCC","soulreaper":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA3klEQVR4nGNkoDIQVdD7j0vu9YNLjOhiGAKUWv6qvg+nvFhjEYYjqOYAUQW9/73SRnjVxKbEMIg1FjEwMCBCg4laDiAGLJ6zhAEWQrCoYqG2JcVPz2EVh4UOzBGwkKBqFDAwYE9oMHnkKIJFB1WjAJfl+ORYYK6jhgMIZcHip+cY0BMqPA34qhgzMDAwMMyNjqaGWxiSly6FszffOYsiBwv+1w8uMWIkQmSN9AB0zYbYygl4CKAHEy0BconIwsCAP/VSC8ASKHo5QXOL0R3AwEAfD2NYTq2sTrYDcMkBAANrVt1LZiL7AAAAAElFTkSuQmCC","thunderbreaker":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAQCAYAAAB3AH1ZAAAA2ElEQVR4nGNkoAEQVdD7j0/+9YNLjDA2E70tR1fDiE8hOZZbBiUxZJbn41U3vXMiw/F18xheP7jESLUQwOfz28y49bBQywHIYHrnRDjbpSofQwwZUD0NIAOY5fgACwMDcQmH2o45vm4ewgEMDAwMmS6yDLa2imRbEFV/CK+FyGBPGyI6UNLA4cP3yXYAOZZjOIBaAN0SmIPQxVEcMH3PY1q4hWBCZGFgQC0ayQWEEjI23zMw0Ckb4rKcqg7AFYr4LH/94BIjVesCBgbiyxSYg6keBcSkJ2Q1AIDxS6mW0QLxAAAAAElFTkSuQmCC","phoenix":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABgElEQVR4nN2XPY7CMBCFJ4gyV8kBKHMEJBSKtCtxGg6AREuRiDtQ7gG4Cr23GsuezF9s2JX2VUlkz/syY48TgP+sqe+CNWbzl+YqgDdA7Vw1A1PfhbUgdLw1XwQ4Pp5NDYhXq9ZAuO6CBsM9H8bWBpACplmgASlIiTkAQJZmzpQGToPOt5cYmJo3X9+LlwFgSoBpxnsuC5JJiSIAGs23FwxjC+G6cy06DoJ7JsXLMpBC4KSp70KaBS7tw9hG07VZYdOLJZDqLZocTvn9/bI0JGtBBeDMsESqMVUCQgHYPmAtvKwMljkZQ9eC2QmlmrvNGYg0w65OqO33Eg1jGyFUAGv112rqu2Cehnj9jqaDwpc5Pp6N63vgU+YAQgnc5sw+18ZScwCArTbH9eb3i7kb5v05XtMtvtjvXBd0i+mE6eLl+gt79C6ajSAL0jLPAGo/ubiWbZlHAHriSfJA0uxZcU3TEgiveRGAF8RjXgUgQXiNUVW/ZtRsrfnb9Kmfll/RD3Wm3j6B5/qYAAAAAElFTkSuQmCC","chronos":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABHElEQVR4nO2XPQ6CQBCFB+MdqLkAib3hHHSERmMF0XNo6IwW2HIOorUJhS01p1gLQ7IhLDs/mC30lbDhffN2wuwC/Lq8qZd+EKq5jLq2GfVazGXA1dK24Hlei01Wu7vxnfMEJnsA4NMHcZSzDaq6MO4/ACKBrm28qi6+Yg6A6AFd202KXnu53lDrSD2A/Sh2HRqAsw2Y+NEAumzVUaonAegpmEz659jqSQA2CI45GWAIMRTVXCQ/CFWWlOr1UCpLSjXn4CJDSMzZs0D/RcdRzh7dLADd/LBPRRBkgDFzCQQJYMy8FxcCDUAZyxQIVg8Mq7c9FwNMRW+CwKZASgBbISUJ0oHkeKJNOoysCUjOhJhtcH4x+d8LnG+Bc70Bn0Oaoaq8TkwAAAAASUVORK5CYII=","phantomblade":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA30lEQVR4nO2UMQrCMBSGv4J3ENy8gODu5tJ7OOkBnJydXFz0IC6CIBRcnER3cVPEQ+jUkManqbG1CO/bCgnf+/80AUVRlIqJfiWqN1v3SgZIxcliD8A2uQAwnMRcT4eolAHstK7YlkPBDbhpJTFg5LkGOC8HJk0jnj2t96V9Jweo+QZ4hS+tK5bkkPMI7Bba/Q22OERq421g2utmrk9R4hRxkSsdr2/s5h3zvTqORHFeqY1pwJX6CEkrYTZKqV3sFqQbEULmH5CkZWNSSG+1VK3vXfiUTAPfnKWiKMrf8gAulXU5LjkeMwAAAABJRU5ErkJggg==","meteor":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABs0lEQVR4nN2Xr0/DQBTHX5c5PK2ZqS8JQTQT+LkpNB5XyV+AHCGB/2NueqY5sZBQg6qpoXj0Idi73L3e77WB8FXt7nbv8759964F+KtK84L/NgOkecGnBkl8IPC6bxvn/FDNaSBdkG15BgAAazDPidWMBkLb+dMNT/OC922TrNmXGMc5YwEomaR5wTHbcrkQv2eP7wIAhVCnumEEoBAoVnfK/akggz+ZXPABiYGY2QZpEFnlcqEAyvUTAqAl9nXBBBvyWOauCazuvCAUN+AHxmfbGgdiXKBCV2z1Ya0ButAUsj6jKBcuz5Vb9nIAALMLzhoQC7lqgQRGlXdXxwX22nGvw8jpghR88/CmDFX3F+I6u90PXAgC0EJg8NdP2Ow+jOsgSHL9rMR0FqF8GLlUrTKoVplyT0UblVfrNLpwzH5gOwmMzuhc8NqGIS7IAek1SnbBC4DK1Rd01pvkDRDqAoA+e1wrGICK1Z1oMvJWM2UfvQtk+biAWdu2pKyot5jBrsBuB/ZGRLOPBnBB6KQLDhBwFriE9UBBdO13FIC+bRJ84ZC1hUPQOqN/6dBWO8XX1P/SN7ko34Pv0MmMAAAAAElFTkSuQmCC","stormcaller":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABIklEQVR4nOWWPRKCMBBGF8c7pE8fbkJtYeMhLKysmYHKE9BSexMZWnpOEQsnjgn52U0CFrxOnMn3djcrAuydIschjAv5+3meBvS5SQIq+HS5ac/7rkaLRAswLqQZbNJ3dVAiKGC2VxEKx0o4v/C1FxuOkTi6wqkhsRwo4THVA3y66BrlQmBrNIEtW28V+AfazdyqA4/7+Ztr3QIK6lfPBqaYJIG+q+H6fC2et1WJ3hbtDszTUPgqWoPoS5ijeqsA5g2WK9wqEBseS/IWKNqqBAD3Vrg6Q/o/wLiQ1OrbqvSOFT2CNcJJAlQw4QDIEbhepQqzM9hwtIAL21go4QArbAElPAnGhWxGKZtRytCIfCRfQmrLs6CqT6k8WWCf4Uog53lvvwyV6ek2whQAAAAASUVORK5CYII=","frostbite":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABgUlEQVR4nO1WsY3DMAykHtkgC3mBAF99bW8gwNUXrlykMuAN7DrVA17AC3kGfUWAoUiKCpLOBwSIZJo8niySACdOOLAdKQEANMOStiMlXHOb7UipGZbsmYUvb3ApqPWO194ksB0pTfPqjQsAAH1sAQBgmldohqWoSFEBdMidc2hE97ELlhomgds1hGleRedWZmjfx7Z4dEUF9rEL1KkETqaPLfSxhds1BPy9TICSoAF4YHpUmmovE6COOXj2aMNJuwloZ6apQP/X3piMgOfOe4Jo2Ut+nwybYUk0Myvg4/c72/u5/6mk+DeCJC+akbVXI3UpoScC74BEWHq+j11OgBYQaf8TyBTgZ1UL6Z3qhKxbgA2Gtl++tvzyTikWIq10enu9Zod+qf+qSoiQCo/2/WgkqglgVjyAVnS8arkJYIdDWDNBSQU3AfrRSB0Os5dU6GPrUqGoAA4l6LQGOJBYt6rYMrWej+TomgeixK2hxAV6zz2jec1kXAUPgbcHPfFJ/ANIUUSlvxTbIgAAAABJRU5ErkJggg==","deathdomain":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABgklEQVR4nO1XMZLCMAw0zJU8I0XyBTqKa3kDDC8gBfeGo+BecBPeQEtBly+QgmfQc5UzG1mSZV8KZkBVbEve9VqyHede3SapAZf9/aGNL3azpDnNzjHgXCJRJw54fZizvk3dJhNRBxFcA+XGkIxGYjoGOLdyjNG270MDl4Ct5uObunWX/f3BKREoYE02lF5SwTJ3wCg121ONqjBoUOm1BMvp9yohCTYHLPa1/M0NHVifA1K9071t6tZ1tys7WXe7sv5UFcQKFIhlPoJvj5/998/qHIxzc1OC4jnABaHsCE7b3k/KiSQC3pA5Bef6LWVpJpB7IFniTASsq8mJM28BrsYnHDXst6oWENDK6Pu0EUlg2/vRrOcU6ctwsZtNLMdwWVR9qXFKlEUVm2JwEqpbwJXR+jAXQcqiYv21XBgcRF4FS/3idiBhybh7wLlnuw0pCU0FqpKmmrR6kQCS0IjgNZv7LhSTEANyDiLro/Tfz3Jc/ejP8hgRzUb7MUklkvpr9rY/nDz7pS6b7YAAAAAASUVORK5CYII=","solarflare":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABh0lEQVR4nMVXO27DMAyliwAGmk2Ah1yhewGfoUv2XCJn8SW6d8kZAnTvFToY0NYCnpxJrkLxK6fwmxxbJB8/IhmAjdHUCsahn9NzOF+r9Tx5jVlhlVEJJEUeEh4ZkUCN514dIgGcWwshfEarj52mkMLP+9vM/Z7G6NJVREDyoO1CYRyj7QK0XShkKd0A6BpyxuPQz0mpB/vTZZGn9N4R4PIbzteG8vr59aU4+/v5VbzjUpJIFAWCiWDPKcMakZwETktRAzjnXuPUOa4mAJRWnIeeNH44/j1/fxSf80ikesBg+4BY7YfjvXHunUGfaRZYQ18jtwNwtlzBy+U7kQ7OjikC/4nNCbC3QLwBUhpQ+LWbYIoA1eEeJUdOwzj08zTGohEtSF4qfSAH15LFVlzbCQH4doy7oTqMHj0LEshhxI3NNdNwf7o0pnGck6AWiTX7gKRb3eelmpDA5RzD1YimMbJTLT/j2QtFZdqGy/078mzGrrW8BqtTkBR4yHhkTDVQEwmrzObT8AbrBubxsIt7eQAAAABJRU5ErkJggg==","gravityrift":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACE0lEQVR4nO1XsU4CQRB9Z8TQWKMdNlJY0JhIYy0FkQ+wJEb9AhpKG3oTNYbSD8BQnH+AiQ2FBTZcYiE0NDZGirWac3Zv5m7PUJDoJJdwx8x7b3bnZueAv25B3oB2q2/o9872Qfx88v4EAOj2mrkwvZ01YtfyCsl04sQu+fnlVhx/05nGfiTCR8iaL3m31ww4GCd377mfm4C3AJcc+MnSJXdF3HSmxlfEehq5tnyPt18i4NHZhuVP8e1W37RbfSPhJQRoain7eqMk/Q0AiIbGAEC5FojCJRHqFpBjNDSGgH2NYigurRCtP/jSu6ThYAYA6FwdppI/h6/i83ItCKStFWuAk49HC0ze5l7kALBf38V99yW+r1QL6pYAbAtI3cXpsaU6k1Gwk/ZeKgavM7UGyrUg0Kqd7ONzFl+aCI4h1YIlgLL3ydwllUT4WGon9CX3FRENjeFb/GsByzRLwPXdAwD7LViWESZxiAKkAMk2i3I31J6nYSUEcIWVakGLS5C599QLOIabvSWAvyL8LeAAbpfbLJbii/s8h6+oVAtWLMfM7IQ8IBoaU2+UEA5mCAcztdVm4WhmbQE/PjlA3o44Hi0ScdoRr66Adn6PR4tMAe5ckDaQJIpQOzpp2qGDSSOevM2t+TALW1yBbq8Z0BQjBboZaiaNda5lDiQciM98UgyfGX3IgRUYy1f/w8RXyG8/zf7tG9NFPaXtiCjgAAAAAElFTkSuQmCC","venombloom":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABQUlEQVR4nO1XMRKCQAwMjq/gEXzBwhlLajs6rKx9gzWVdHTWls5Y+AUe4Te0ChNDcgk3jqczbAOE3O3CJXsAMCMxMk/S5bF/8liZN9nUHAlLD3nb9WIcCTw5GoI3tYkRdVUAAICVExKxiCVHWDlt14vLYwr4FpILMItQA64/HgHs5fiIAEqo3ZsiRKxOWjR0Mkp+2N5G447n9XCO47hg3hEjAbz666qAtutNckkEfwCcj4oYuZn0+jTy6303nG9Wp5EIbSmoiKELPH2vkfNrzNPqhXpDVBtyciseQnIf+E8BtOA8cZeAMm+yUNEAvLcYJ5O6QAPtAtMH6CCE1wfQP7ivqD5ARfCYx4wkJ+TiTSekIqw3ocFyP4rJm5Hm8RKxB9HbMRUSQ4z4XR8ItSXCUw/RH6WWCJzYkxPiSP5jMiM5XvGPzhTgkt8fAAAAAElFTkSuQmCC","seismiccrown":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABH0lEQVR4nO2VMQrCQBBFv2Kn90gl2HkFQawieAVbIaWlpSAeI6CVCF4hR/Ae6WOVMJnszm52NoWQVyY78//+mRBg5J8pi1ul7THVimtNBBuIRZABfmtNCqoE0ixXm2gM+Daoz6VZjs/rgnmy7C1Ktaa2FyH41PMznRFITfjtAWCzO7dG0ddgY2CxPk18TISI8OdUy7qEZXGraBG9vQnbQvI+HKMB13bT+G11vNZm3JqAyYTvrH3FRQO0MM1yb3Fa4xJ3GjA1sMUvmZCY8AeuuGsDJiRTz+sBQPsLACL+jCRxiZlWSErEB1UCPvswqIEYWEdwP67EwmS7BwB83w/nWYlOAnxLY2LqHTQCenstvb+CWMI1xgSGGMOQox0ZUfED9YClwQlbHokAAAAASUVORK5CYII="};
const weapons = [
  {
    "n": "Espada",
    "cat": "Melee",
    "img": "sword",
    "desc": "35 HP · 0.65 s · 85 px"
  },
  {
    "n": "Martillo",
    "cat": "Melee",
    "img": "hammer",
    "desc": "50 HP · 1.8 s · 75 px"
  },
  {
    "n": "Dagas",
    "cat": "Melee",
    "img": "daggers",
    "desc": "18 HP · 0.3 s · 55 px"
  },
  {
    "n": "Lanza",
    "cat": "Melee",
    "img": "spear",
    "desc": "30 HP · 0.75 s · 110 px"
  },
  {
    "n": "Guadaña",
    "cat": "Melee",
    "img": "scythe",
    "desc": "45 HP · 1.2 s · 95 px"
  },
  {
    "n": "Katana",
    "cat": "Melee",
    "img": "katana",
    "desc": "28 HP · 0.42 s · 90 px"
  },
  {
    "n": "Guanteletes",
    "cat": "Melee",
    "img": "gauntlets",
    "desc": "30 HP · 0.45 s · 58 px"
  },
  {
    "n": "Blood Blade",
    "cat": "Melee",
    "img": "bloodblade",
    "desc": "34 HP · 0.8 s · 80 px"
  },
  {
    "n": "Battle Axe",
    "cat": "Melee",
    "img": "battleaxe",
    "desc": "48 HP · 1.25 s · 90 px"
  },
  {
    "n": "Frost Fang",
    "cat": "Melee",
    "img": "frostfang",
    "desc": "26 HP · 0.8 s · 82 px"
  },
  {
    "n": "War Staff",
    "cat": "Melee",
    "img": "warstaff",
    "desc": "32 HP · 1.05 s · 82 px"
  },
  {
    "n": "Pistola",
    "cat": "Ranged",
    "img": "pistol",
    "desc": "20 HP · 0.35 s · 650 px"
  },
  {
    "n": "Escopeta",
    "cat": "Ranged",
    "img": "shotgun",
    "desc": "8 × 5 HP · 0.9 s · 320 px"
  },
  {
    "n": "Bola de fuego",
    "cat": "Ranged",
    "img": "fireball",
    "desc": "30 HP · 1.1 s · 500 px"
  },
  {
    "n": "Arco",
    "cat": "Ranged",
    "img": "bow",
    "desc": "26 HP · 0.8 s · 550 px"
  },
  {
    "n": "Sniper",
    "cat": "Ranged",
    "img": "sniper",
    "desc": "45 HP · 1.5 s · 850 px"
  },
  {
    "n": "Shuriken",
    "cat": "Ranged",
    "img": "shuriken",
    "desc": "14 HP · 0.28 s · 480 px"
  },
  {
    "n": "Ice Wand",
    "cat": "Ranged",
    "img": "icewand",
    "desc": "18 HP · 0.85 s · 520 px"
  },
  {
    "n": "Poison Staff",
    "cat": "Ranged",
    "img": "poisonstaff",
    "desc": "12 HP + veneno · 1.05 s · 460 px"
  },
  {
    "n": "Acid Flask",
    "cat": "Ranged",
    "img": "acidflask",
    "desc": "14 HP iniciales + zona · 1.8 s · 310 px"
  },
  {
    "n": "Rune Mine",
    "cat": "Ranged",
    "img": "runemine",
    "desc": "45 HP · 2.5 s · 220 px"
  },
  {
    "n": "Dual Pistols",
    "cat": "Ranged",
    "img": "dualpistols",
    "desc": "13 × 2 HP · 0.5 s · 500 px"
  },
  {
    "n": "Arc Wand",
    "cat": "Ranged",
    "img": "arcwand",
    "desc": "24 HP + descarga · 1 s · 540 px"
  },
  {
    "n": "Tri-Bow",
    "cat": "Ranged",
    "img": "tribow",
    "desc": "12 × 3 HP · 0.95 s · 500 px"
  },
  {
    "n": "Ember Launcher",
    "cat": "Ranged",
    "img": "emberlauncher",
    "desc": "38 HP · 1.6 s · 480 px"
  },
  {
    "n": "Blink",
    "cat": "Gear",
    "img": "blink",
    "desc": "Teletransporte corto"
  },
  {
    "n": "Overdrive",
    "cat": "Gear",
    "img": "overdrive",
    "desc": "Aumento de velocidad"
  },
  {
    "n": "Aegis",
    "cat": "Gear",
    "img": "aegis",
    "desc": "Escudo temporal"
  },
  {
    "n": "Dash",
    "cat": "Gear",
    "img": "dash",
    "desc": "Impulso rápido"
  },
  {
    "n": "Medkit",
    "cat": "Gear",
    "img": "medkit",
    "desc": "Recupera hasta 35 HP"
  },
  {
    "n": "Ghost",
    "cat": "Gear",
    "img": "ghost",
    "desc": "Invisibilidad temporal"
  },
  {
    "n": "Excalibur",
    "cat": "Unique",
    "img": "excalibur",
    "desc": "Ondas de energía · 3 usos"
  },
  {
    "n": "Obliterator",
    "cat": "Unique",
    "img": "obliterator",
    "desc": "Rayo penetrante · 2 usos"
  },
  {
    "n": "Black Hole",
    "cat": "Unique",
    "img": "blackhole",
    "desc": "Pulso gravitacional · 2 usos"
  },
  {
    "n": "Soul Reaper",
    "cat": "Unique",
    "img": "soulreaper",
    "desc": "Robo de vida · 3 usos"
  },
  {
    "n": "Thunderbreaker",
    "cat": "Unique",
    "img": "thunderbreaker",
    "desc": "Descarga circular · 2 usos"
  },
  {
    "n": "Phoenix",
    "cat": "Unique",
    "img": "phoenix",
    "desc": "Explosión de fuego · 2 usos"
  },
  {
    "n": "Chronos",
    "cat": "Unique",
    "img": "chronos",
    "desc": "Ralentización temporal · 2 usos"
  },
  {
    "n": "Phantom Blade",
    "cat": "Unique",
    "img": "phantomblade",
    "desc": "Desplazamiento y corte · 3 usos"
  },
  {
    "n": "Meteor",
    "cat": "Unique",
    "img": "meteor",
    "desc": "Impacto de meteorito · 2 usos"
  },
  {
    "n": "Stormcaller",
    "cat": "Unique",
    "img": "stormcaller",
    "desc": "Tormenta eléctrica · 2 usos"
  },
  {
    "n": "Frostbite",
    "cat": "Unique",
    "img": "frostbite",
    "desc": "Zona de hielo · 2 usos"
  },
  {
    "n": "Death's Domain",
    "cat": "Unique",
    "img": "deathdomain",
    "desc": "Dominio oscuro · 2 usos"
  },
  {
    "n": "Solar Flare",
    "cat": "Unique",
    "img": "solarflare",
    "desc": "Energía solar · 2 usos"
  },
  {
    "n": "Gravity Rift",
    "cat": "Unique",
    "img": "gravityrift",
    "desc": "Atracción gravitacional · 2 usos"
  },
  {
    "n": "Venom Bloom",
    "cat": "Unique",
    "img": "venombloom",
    "desc": "Zona venenosa · 2 usos"
  },
  {
    "n": "Seismic Crown",
    "cat": "Unique",
    "img": "seismiccrown",
    "desc": "Ondas sísmicas · 2 usos"
  }
];
const $ = s => document.querySelector(s);
const versions = [
 {tag:'v1.4', title:'Social Hub Update',desc:'Lobby jugable, terminal de votación y estación de personalización.'},
 {tag:'v1.3', title:'Lobby & Interface Update',desc:'Votación de mapas, personalización y HUD separado de la arena.'},
 {tag:'v1.2.2', title:'Melee Combat Overhaul',desc:'Animaciones individuales y efectos de impacto.'},
 {tag:'v1.2.1', title:'Corrección de mapas',desc:'Corrección del selector de escenarios.'},
 {tag:'v1.2', title:'Worlds & Weapons',desc:'Infernal Forge, Frost Citadel y seis armas nuevas.'},
 {tag:'v1.1', title:'Arsenal & Balance',desc:'Balance de daño, zonas reforzadas y meteorito animado.'},
 {tag:'v1.0', title:'Lanzamiento inicial',desc:'Primera versión de la arena PvP.'}
];
const defaultDownloads = {
 'v1.4': 'https://github.com/Nethanel31/Random-Arsenal/releases/download/v1.4/ArV1.4.zip',
 'v1.3': 'https://github.com/Nethanel31/Random-Arsenal/releases/download/v1.3/ArV1.3.zip',
 'v1.2.2': 'https://github.com/Nethanel31/Random-Arsenal/releases/download/v1.2.2/ArV1.2.2.zip'
};
const suppliedConfig = window.RA_CONFIG || {};
const config = {
 ...suppliedConfig,
 repository: suppliedConfig.repository || 'Nethanel31/Random-Arsenal',
 downloads: {...defaultDownloads, ...Object.fromEntries(Object.entries(suppliedConfig.downloads || {}).filter(([,url]) => validURL(url)))}
};
const gh = location.hostname.match(/^([\w-]+)\.github\.io$/i);
const repoPath = location.pathname.split('/').filter(Boolean)[0];
const inferred = gh ? `${gh[1]}/${repoPath && !repoPath.includes('.') ? repoPath : location.hostname}` : '';
const repo = /^[\w.-]+\/[\w.-]+$/.test(config.repository || inferred) ? (config.repository || inferred) : '';
function validURL(s){try{const u=new URL(s);return u.protocol==='https:'?u.href:null}catch{return null}}
function setDownload(a,url){const safe=validURL(url);if(safe){a.href=safe;a.removeAttribute('aria-disabled');a.textContent='↓ Descargar ZIP'}else{a.removeAttribute('href');a.setAttribute('aria-disabled','true');a.textContent='Descarga pendiente'}}
const links = new Map();
for(const v of versions){const row=document.createElement('article');row.className='version-row';const tag=document.createElement('strong');tag.textContent=v.tag;const text=document.createElement('p');text.textContent=`${v.title} · ${v.desc}`;const a=document.createElement('a');a.className='btn secondary';setDownload(a,config.downloads?.[v.tag]);links.set(v.tag,a);row.append(tag,text,a);$('#versions').append(row)}
function updateLatest(){setDownload($('#latest-download'),links.get(versions[0].tag)?.getAttribute('href'));}
updateLatest();
if(links.get(versions[0].tag).hasAttribute('href')) $('#release-status').textContent='Descarga disponible. Comprueba que tus amigos usen la misma versión.';
async function loadReleases(){
 if(!repo){$('#release-status').textContent='Aún no hay enlaces configurados. Publica los ZIP en GitHub Releases o añade sus enlaces en config.js.';return}
 const releaseLink=$('#release-link');releaseLink.href=`https://github.com/${repo}/releases`;releaseLink.hidden=false;
 try{
  const res=await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`,{headers:{Accept:'application/vnd.github+json'}});
  if(!res.ok)throw Error('API '+res.status);
  const releases=await res.json();
  for(const v of versions){
   // Si la API responde, prioriza el ZIP publicado, incluso si su nombre difiere del enlace predeterminado.
   const release=releases.find(r=>!r.draft&&r.tag_name===v.tag);
   // Solo el ZIP de Windows adjuntado por el desarrollador, no Source code.
   const asset=release?.assets?.find(a=>/^(?:RandomArsenal[_-]?|Ar[_-]?)v[\d._-]+(?:[_-]Windows(?:[_-]x64)?)?\.zip$/i.test(a.name));
   if(asset)setDownload(links.get(v.tag),asset.browser_download_url);
  }
  updateLatest();$('#release-status').textContent=links.get(versions[0].tag).hasAttribute('href')?'Descarga disponible. Comprueba que tus amigos usen la misma versión.':`La compilación ${versions[0].tag} todavía no está disponible como ZIP publicado.`;
 }catch(e){$('#release-status').textContent=links.get(versions[0].tag).hasAttribute('href')?'Descarga disponible. No se pudieron consultar otras versiones automáticamente.':'No se pudieron consultar los lanzamientos. Revisa el enlace Ver lanzamientos o configura los enlaces directos.';}
}
loadReleases();
let cat='all';function renderWeapons(){const q=$('#weapon-search').value.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');const list=weapons.filter(w=>(cat==='all'||w.cat===cat)&&w.n.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').includes(q));const fragment=document.createDocumentFragment();for(const w of list){const card=document.createElement('article');card.className='weapon';card.dataset.cat=w.cat;const picture=document.createElement('div');picture.className='weapon-icon';const img=document.createElement('img');img.src=embeddedWeaponImages[w.img];img.alt='';img.loading='lazy';picture.append(img);const type=document.createElement('span');type.className='type';type.textContent=w.cat;const h=document.createElement('h3');h.textContent=w.n;const p=document.createElement('p');p.textContent=w.desc;card.append(picture,type,h,p);fragment.append(card)}$('#weapon-grid').replaceChildren(fragment);$('#weapon-count').textContent=`${list.length} de ${weapons.length} elementos`;$('#empty-weapons').hidden=list.length!==0;}
for(const b of document.querySelectorAll('.tab'))b.addEventListener('click',()=>{cat=b.dataset.cat;for(const t of document.querySelectorAll('.tab')){t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))}renderWeapons()});$('#weapon-search').addEventListener('input',renderWeapons);renderWeapons();
const toggle=$('.nav-toggle'),nav=$('#nav-links');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')});for(const a of nav.querySelectorAll('a'))a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú')});
